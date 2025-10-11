import { SEVERINO_ADDRESS } from "@/config/constant";
import { WagmiProvider, createConfig, http, useAccount, useReadContract, useWriteContract, useWatchContractEvent } from 'wagmi';
import { severinoAbi } from "@/config/severinoAbi";


interface PoolInfo {
    lpToken: `0x${string}`;
    allocPoint: bigint;
    lastRewardBlock: bigint;
    accGambPerShare: bigint;
}

interface UserInfo {
    amount: bigint;
    rewardDebt: bigint;
}

interface UsePoolInfoReturn {
    poolInfo: PoolInfo | undefined;
    userInfo: UserInfo | undefined;
    pendingRewards: bigint | undefined;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    refetch: () => void;
}

export function usePoolInfo(pid: number): UsePoolInfoReturn {
    const { address } = useAccount();

    const poolInfoQuery = useReadContract({
        address: SEVERINO_ADDRESS,
        abi: severinoAbi,
        functionName: 'poolInfo',
        args: [BigInt(pid)]
    });

    const userInfoQuery = useReadContract({
        address: SEVERINO_ADDRESS,
        abi: severinoAbi,
        functionName: 'userInfo',
        args: [BigInt(pid), address!],
        query: {
            enabled: !!address,
            retry: 3,
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
        }
    });

    const pendingQuery = useReadContract({
        address: SEVERINO_ADDRESS,
        abi: severinoAbi,
        functionName: 'pendingGamb',
        args: [BigInt(pid), address!],
        query: {
            enabled: !!address,
            retry: 3,
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
        }
    });

    
    const refetch = () => {
        poolInfoQuery.refetch();
        userInfoQuery.refetch();
        pendingQuery.refetch();
    };

    return {
        poolInfo: poolInfoQuery.data as PoolInfo | undefined,
        userInfo: userInfoQuery.data as UserInfo | undefined,
        pendingRewards: pendingQuery.data as bigint | undefined,
        isLoading: poolInfoQuery.isLoading || userInfoQuery.isLoading || pendingQuery.isLoading,
        isError: poolInfoQuery.isError || userInfoQuery.isError || pendingQuery.isError,
        error: poolInfoQuery.error || userInfoQuery.error || pendingQuery.error,
        refetch
    };
}