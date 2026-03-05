import React, { ElementType, useState } from "react"
import { useParams } from "react-router-dom"
import Button from "@/shared/components/Button"
import ProjectOverview from "@/shared/components/ProjectViews/ProjectOverview"
import ProjectDashboard from "@/shared/components/ProjectViews/ProjectDashboard"
import listIcon from '@/assets/images/list_icon.svg'
import usersIcon from '@/assets/images/users_icon.svg'
import dbIcon from '@/assets/images/db_icon.svg'

type ViewType = "overview" | "dashboard" | "users" | "database"

export default function ProjectPage() {
    const viewMap = {
        overview: ProjectOverview,
        dashboard: ProjectDashboard,
        users: ProjectOverview,
        database: ProjectOverview
    }

    const [view, setView] = useState<ViewType>("overview")
    const CurrentView = viewMap[view]

    return (
        <section className="projectsPage__container">
            <section className="projects__pagination-container">
                <label htmlFor=".pagination__list">Group Label</label>
                <ul className="pagination__list">
                    <Button 
                        view="overview" 
                        onSelect={setView} 
                        iconUrl={listIcon}
                        isActive={view === "overview"}
                    >
                        Overview
                    </Button>
                    <Button 
                        view="dashboard" 
                        onSelect={setView} 
                        iconUrl={listIcon}
                        isActive={view === "dashboard"}
                    >
                        Project Dashboard
                    </Button>
                    <Button 
                        view="dashboard" 
                        onSelect={setView} 
                        iconUrl={usersIcon}
                        isActive={view === "users"}
                    >
                        Users
                    </Button>
                    <Button 
                        view="dashboard" 
                        onSelect={setView} 
                        iconUrl={dbIcon}
                        isActive={view === "database"}
                    >
                        Data base
                    </Button>
                </ul>
            </section>
            <section className="project__view">
                <CurrentView />
            </section>
        </section>
    )
}