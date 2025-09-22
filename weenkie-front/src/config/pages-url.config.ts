class DASHBOARD {
    private root = '/i'

    HOME = this.root
    TASKS = `${this.root}/tasks`
    HABITS = `${this.root}/habits`
    TIMER = `${this.root}/timer`
    TIME_BLOCKING = `${this.root}/time-blocking`
    INTERVIEWS = `${this.root}/interviews`
    SETTINGS = `${this.root}/settings`
    PRICING = `/pricing`
}

export const DASHBOARD_PAGES = new DASHBOARD()