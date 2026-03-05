import React, {ElementType, useState} from "react"
import { useParams } from "react-router-dom"
import Button from "@/shared/components/Button"
import ProjectOverview from "@/shared/components/ProjectViews/ProjectOverview"
import ProjectDashboard from "@/shared/components/ProjectViews/ProjectDashboard"

type ViewType = "overview" | "dashboard"

export default function ProjectPage() {

    const viewMap = {
        overview: ProjectOverview,
        dashboard: ProjectDashboard,
    }

    const [view, setView] = useState<ViewType>("overview")

    const CurrentView = viewMap[view]

    return (
        <section className="projects-page__container">
            <section className="projects__filters-container">
                <ul className="filters__list">
                    <Button view="overview" onSelect={setView}>
                        Show Some
                    </Button>

                    <Button view="dashboard" onSelect={setView}>
                        Show Other
                    </Button>
                </ul>
            </section>
            <section className="projects-container">
                <CurrentView />
            </section>
        </section>
    )
}