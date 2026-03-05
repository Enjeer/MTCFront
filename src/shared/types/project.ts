type Transaction = {
    id: string
    name: string
    amount: number
    date: string
}

type Downtime = {
    down: string
    restored: string
}

type ResourcePoint = {
    time: string
    load: number
}

type Project = {
    projectInfo: {
        name: string
        description: string
        timeOnPlatform: string
        plan: {
            type: string
            annual: number
            monthly: number
        }
    }

    projectFinance: {
        totalSpent: number
        transactions: Transaction[]
    }

    virtualMachine: {
        os: string
        state: string
        cpu: number
        memory: number
        ram: number
    }

    users: {
        timestamp: string
        users: number
        active: number
        inactive: number
        total: number
    }[]

    downTime: Downtime[]

    resourceUsage: {
        cpu: ResourcePoint[]
        memory: ResourcePoint[]
        ram: ResourcePoint[]
    }
}

interface ResourceUsageChartProps {
    cpu: ResourcePoint[]
    memory: ResourcePoint[]
    ram: ResourcePoint[]
}