import { sepolia, mainnet, bscTestnet, bsc } from '@reown/appkit/networks'
import type { AppKitNetwork } from '@reown/appkit/networks'

// Get projectId from https://dashboard.reown.com
export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID!

if (!projectId) {
  throw new Error('Project ID is not defined')
}

export const networks = [sepolia, mainnet, bsc, bscTestnet] as [AppKitNetwork, ...AppKitNetwork[]]

