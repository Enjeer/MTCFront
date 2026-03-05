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
        transactions: [{name: string, amount: number, id: string}]
    }
    virtualMachie: {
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
    }
    downTime: [{down: string, restored: string}]
    resourceUsage: {
        cpu: [{time: string, load: number}]
        memory: [{time: string, load: number}]
        ram: [{time: string, load: number}]
    }
}