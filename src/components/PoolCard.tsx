import { useState } from 'react';
import { useAccount, useWriteContract} from 'wagmi';

import { useQueryClient } from '@tanstack/react-query'
import { parseUnits, formatUnits } from 'viem';
import { Coins, ArrowDown, ArrowUp, LogOut } from 'lucide-react';
import { usePoolInfo } from '@/hooks/usePoolInfo';
import { SEVERINO_ADDRESS } from "@/config/constant";
import { severinoAbi } from "@/config/severinoAbi";

interface PoolCardProps {
    pid: number;
}

export function PoolCard({ pid }: PoolCardProps) {
    const [depositAmount, setDepositAmount] = useState<string>('');
    const [withdrawAmount, setWithdrawAmount] = useState<string>('');
    const [showDeposit, setShowDeposit] = useState<boolean>(true);

    const { address } = useAccount();
    const { poolInfo, userInfo, pendingRewards, isLoading } = usePoolInfo(pid);
    const { writeContractAsync } = useWriteContract();
    const queryClient = useQueryClient();

    const handleDeposit = async (): Promise<void> => {
        if (!depositAmount || !address) return;

        try {
            const amount = parseUnits(depositAmount, 18);
            await writeContractAsync({
                address: SEVERINO_ADDRESS,
                abi: severinoAbi,
                functionName: 'deposit',
                args: [BigInt(pid), amount]
            });

            setDepositAmount('');
            // Invalida todas as queries relacionadas ao pool
            queryClient.invalidateQueries({ queryKey: ['poolInfo'] });
            queryClient.invalidateQueries({ queryKey: ['userInfo'] });
            queryClient.invalidateQueries({ queryKey: ['pendingGamb'] });
        } catch (error) {
            console.error('Deposit failed:', error);
        }
    };

    const handleWithdraw = async (): Promise<void> => {
        if (!withdrawAmount || !address) return;

        try {
            const amount = parseUnits(withdrawAmount, 18);
            await writeContractAsync({
                address: SEVERINO_ADDRESS,
                abi: severinoAbi,
                functionName: 'withdraw',
                args: [BigInt(pid), amount]
            });

            setWithdrawAmount('');
            queryClient.invalidateQueries({ queryKey: ['poolInfo'] });
            queryClient.invalidateQueries({ queryKey: ['userInfo'] });
            queryClient.invalidateQueries({ queryKey: ['pendingGamb'] });
        } catch (error) {
            console.error('Withdraw failed:', error);
        }
    };

    const handleEmergencyWithdraw = async (): Promise<void> => {
        if (!address) return;

        if (!confirm('Emergency withdraw will forfeit your pending rewards. Continue?')) {
            return;
        }

        try {
            await writeContractAsync({
                address: SEVERINO_ADDRESS,
                abi: severinoAbi,
                functionName: 'emergencyWithdraw',
                args: [BigInt(pid)]
            });

            queryClient.invalidateQueries({ queryKey: ['poolInfo'] });
            queryClient.invalidateQueries({ queryKey: ['userInfo'] });
            queryClient.invalidateQueries({ queryKey: ['pendingGamb'] });
        } catch (error) {
            console.error('Emergency withdraw failed:', error);
        }
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
            </div>
        );
    }

    // Extract data with proper typing
    const stakedAmount = userInfo?.amount ? formatUnits(userInfo.amount, 18) : '0';
    const pending = pendingRewards ? formatUnits(pendingRewards, 18) : '0';
    const depositFee = poolInfo ? Number(poolInfo.depositFee || 0) / 100 : 0;
    const allocPoints = poolInfo?.allocPoint ? poolInfo.allocPoint.toString() : '0';

    const formatNumber = (value: string): string => {
        const num = parseFloat(value);
        return isNaN(num) ? '0.0000' : num.toFixed(4);
    };

    return (
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3">
                        <Coins className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">Pool #{pid}</h3>
                        <p className="text-sm text-gray-500">{allocPoints} Alloc Points</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-500">Deposit Fee</p>
                    <p className="text-lg font-bold text-purple-600">{depositFee}%</p>
                </div>
            </div>

            {/* User Stats */}
            {address && (
                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <div>
                        <p className="text-xs text-gray-600 mb-1">Your Staked</p>
                        <p className="text-lg font-bold text-gray-900">{formatNumber(stakedAmount)} LP</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-600 mb-1">Pending GAMB</p>
                        <p className="text-lg font-bold text-green-600">{formatNumber(pending)}</p>
                    </div>
                </div>
            )}

            {/* Interaction Section */}
            {address ? (
                <div className="space-y-4">
                    {/* Tab Navigation */}
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => setShowDeposit(true)}
                            className={`flex-1 py-2 text-sm font-medium transition-colors ${showDeposit
                                    ? 'text-purple-600 border-b-2 border-purple-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <ArrowDown className="w-4 h-4 inline mr-1" />
                            Deposit
                        </button>
                        <button
                            onClick={() => setShowDeposit(false)}
                            className={`flex-1 py-2 text-sm font-medium transition-colors ${!showDeposit
                                    ? 'text-purple-600 border-b-2 border-purple-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <ArrowUp className="w-4 h-4 inline mr-1" />
                            Withdraw
                        </button>
                    </div>

                    {/* Deposit Form */}
                    {showDeposit ? (
                        <div>
                            <input
                                type="text"
                                value={depositAmount}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                    setDepositAmount(e.target.value.replace(/[^0-9.]/g, ''))
                                }
                                placeholder="0.0"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                            />
                            <button
                                onClick={handleDeposit}
                                disabled={!depositAmount || parseFloat(depositAmount) <= 0}
                                className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                Deposit LP Tokens
                            </button>
                        </div>
                    ) : (
                        /* Withdraw Form */
                        <div>
                            <input
                                type="text"
                                value={withdrawAmount}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                    setWithdrawAmount(e.target.value.replace(/[^0-9.]/g, ''))
                                }
                                placeholder="0.0"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                            />
                            <div className="flex space-x-2 mt-3">
                                <button
                                    onClick={handleWithdraw}
                                    disabled={!withdrawAmount || parseFloat(withdrawAmount) <= 0 || parseFloat(withdrawAmount) > parseFloat(stakedAmount)}
                                    className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    Withdraw
                                </button>
                                <button
                                    onClick={handleEmergencyWithdraw}
                                    disabled={parseFloat(stakedAmount) === 0}
                                    className="px-4 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    title="Emergency Withdraw (forfeits rewards)"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                /* Wallet Connect Prompt */
                <div className="text-center py-4">
                    <p className="text-gray-500 text-sm mb-3">Connect wallet to interact</p>
                    <w3m-button />
                </div>
            )}
        </div>
    );
}