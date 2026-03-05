import React from "react"
import DashboardView from "@/shared/components/DashboardView"
import { useParams } from "react-router-dom"

export default function DashboardPage() {
    const { documentId } = useParams<{ documentId: string }>()
    return (
        <section className="dashboard-container">
            <section className="dashboard__setting"></section>
            <section className="dashboard__content">
                <DashboardView>

                </DashboardView>
            </section>
        </section>
    )
}