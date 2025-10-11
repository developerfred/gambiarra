'use client'

import {  projectId, networks } from '@/config'
import { createAppKit } from '@reown/appkit/react'
import React, { type ReactNode } from 'react'

if (!projectId) {
  throw new Error('Project ID is not defined')
}


const metadata = {
  name: 'Gambiarra Finance',
  description: 'Farm GAMB tokens with LP staking',
  url: 'https://github.com/developerfred/gambiarra',
  icons: ['https://avatars.githubusercontent.com/u/57037080?v=4']
};


export const modal = createAppKit({
  adapters: [],
  projectId,
  networks,
  metadata,
  themeMode: 'light',
  features: {
    analytics: true, 
    socials: [],
    email: false
  },
  themeVariables: {
    '--w3m-accent': '#000000',
  }
})

function ContextProvider({ children }: { children: ReactNode}) {
  return (
    <>{children}</>
  )
}

export default ContextProvider
