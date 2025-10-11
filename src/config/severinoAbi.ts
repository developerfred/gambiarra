export const severinoAbi = [
    {
        inputs: [],
        name: 'poolLength',
        outputs: [{ type: 'uint256' }],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }],
        name: 'poolInfo',
        outputs: [
            { name: 'lpToken', type: 'address' },
            { name: 'allocPoint', type: 'uint256' },
            { name: 'lastRewardBlock', type: 'uint256' },
            { name: 'accGambPerShare', type: 'uint256' },
            { name: 'depositFeeBP', type: 'uint16' }
        ],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }, { type: 'address' }],
        name: 'userInfo',
        outputs: [
            { name: 'amount', type: 'uint256' },
            { name: 'rewardDebt', type: 'uint256' }
        ],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }, { type: 'address' }],
        name: 'pendingGamb',
        outputs: [{ type: 'uint256' }],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }, { type: 'uint256' }],
        name: 'deposit',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }, { type: 'uint256' }],
        name: 'withdraw',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    },
    {
        inputs: [{ type: 'uint256' }],
        name: 'emergencyWithdraw',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
] as const;
