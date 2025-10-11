'use client'
import { ConnectButton } from "@/components/ConnectButton";
import { InfoList } from "@/components/InfoList";
import { ActionButtonList } from "@/components/ActionButtonList";
import Image from 'next/image';
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Coins, TrendingUp, Wallet, AlertCircle, ArrowDown, ArrowUp, LogOut } from 'lucide-react';
import { formatUnits, parseUnits } from 'viem';
import { useAccount } from "wagmi";
import { useState } from "react";
import { PoolCard } from "@/components/PoolCard";
import {
  useAppKitState,
  useAppKitTheme,
  useAppKitEvents,
  useAppKitAccount,
  useWalletInfo
} from '@reown/appkit/react-core'

export default function Home() {
  const { address, caipAddress, isConnected, embeddedWalletInfo } = useAppKitAccount();
  const [poolCount] = useState(3); 


  return (
   <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
         <header className="bg-white shadow-md border-b border-gray-200">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-between items-center py-4">
               <div className="flex items-center space-x-3">
                 <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-2">
                   <TrendingUp className="w-6 h-6 text-white" />
                 </div>
                 <div>
                   <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                     Gambiarra Finance
                   </h1>
                   <p className="text-xs text-gray-500">Farm GAMB Tokens</p>
                 </div>
               </div>
               <div className="flex items-center space-x-4">
                 {isConnected && address && (
                   <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-lg">
                     <Wallet className="w-4 h-4 text-purple-600" />
                     <span className="text-sm font-medium text-gray-700">
                       {address.slice(0, 6)}...{address.slice(-4)}
                     </span>
                   </div>
                 )}
                 <w3m-button />
               </div>
             </div>
           </div>
         </header>
   
         <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           {!isConnected ? (
             <div className="text-center py-20">
               <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                 <Wallet className="w-12 h-12 text-white" />
               </div>
               <h2 className="text-4xl font-bold text-gray-900 mb-4">
                 Connect Your Wallet
               </h2>
               <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                 Start farming GAMB tokens by connecting your wallet and staking LP tokens
               </p>
               <w3m-button />
             </div>
           ) : (
             <div>
               <div className="mb-8">
                 <h2 className="text-3xl font-bold text-gray-900 mb-2">Farming Pools</h2>
                 <p className="text-gray-600">Stake LP tokens to earn GAMB rewards</p>
               </div>
   
               <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
                 <div className="flex items-start">
                   <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                   <div>
                     <p className="text-sm font-medium text-blue-900">
                       Remember to approve LP tokens before depositing
                     </p>
                     <p className="text-xs text-blue-700 mt-1">
                       You'll need to make two transactions: one to approve and one to deposit
                     </p>
                   </div>
                 </div>
               </div>
   
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {Array.from({ length: poolCount }, (_, i) => (
                   <PoolCard key={i} pid={i} />
                 ))}
               </div>
             </div>
           )}
         </main>
   
         <footer className="bg-white border-t border-gray-200 mt-16">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
             <p className="text-center text-gray-500 text-sm">
               Gambiarra Finance © 2025 - Farm with confidence
             </p>
           </div>
         </footer>      
       </div>

      

  );
}