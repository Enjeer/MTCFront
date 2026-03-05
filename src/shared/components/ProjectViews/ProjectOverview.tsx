import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProject } from "@/features/project/projectSlice"
import { RootState, AppDispatch } from "@/app/store"

import serverIcon from "@/assets/images/server_icon.svg"
import usersIcon from "@/assets/images/users_icon.svg"
import clockIcon from "@/assets/images/clock_icon.svg"
import pulseIcon from "@/assets/images/pulse_icon.svg"

import UsersChart from "../charts/UserChart"
import DowntimeChart from "../charts/DowntimeChart"
import ResourceUsageChart from "../charts/ResourceUsageChart"

export default function ProjectOverview() {
    const dispatch = useDispatch<AppDispatch>()
    const { data, loading } = useSelector((state: RootState) => state.project)

    useEffect(() => {
        dispatch(fetchProject())
    }, [dispatch])

    if (loading) return <div>Loading project...</div>

    // Если проекта нет — показываем отдельный элемент
    if (!data) {
        return (
            <section className="view-container">
                <div className="no-project">
                    <h2>No project found</h2>
                    <p>Please create a project to see its details.</p>
                </div>
            </section>
        )
    }

    // Если проект есть, вытаскиваем данные с безопасными fallback
    const projectInfo = data.projectInfo ?? {
        name: "N/A",
        description: "N/A",
        timeOnPlatform: "N/A",
        plan: { type: "N/A", annual: 0, monthly: 0 }
    }

    const finance = data.projectFinance ?? { totalSpent: 0, transactions: [] }
    const users = data.users ?? []
    const downtime = data.downTime ?? []
    const resourceUsage = data.resourceUsage ?? { cpu: [], memory: [], ram: [] }
    const virtualMachine = data.virtualMachine ?? {
        os: "Unknown",
        state: "Unknown",
        cpu: 0,
        memory: 0,
        ram: 0
    }

    return (
        <section className="view-container">
            <div className="overview__container">

                {/* PROJECT INFO */}
                <section className="overview__element">
                    <article className="overview__project-details">
                        <h2 className="project__name">{projectInfo.name}</h2>
                        <p className="project__description">{projectInfo.description}</p>
                        <span className="project__time">
                            {projectInfo.timeOnPlatform}
                            <br />
                            We appreciate your loyalty
                        </span>
                    </article>

                    <section className="project__plan">
                        <span className="plan__header">plan</span>
                        <h2 className="plan__type">{projectInfo.plan.type}</h2>
                        <div className="plan__details">
                            <div className="plan__billing">
                                <span className="billing__billing-annual">{projectInfo.plan.annual}$ annually</span>
                                <span className="billing__billing-monthly">{projectInfo.plan.monthly}$ / month</span>
                            </div>
                            <button className="billing__button btn-secondary" id="changePlan">
                                Change plan
                            </button>
                        </div>
                    </section>
                </section>

                {/* FINANCE */}
                <section className="overview__element">
                    <article className="finance__spendings">
                        <h2>{finance.totalSpent}$</h2>
                        <p>Total spent</p>
                    </article>

                    <section className="finance__transactions">
                        <span>Recent Transactions</span>
                        <button className="transactions__button-window">
                            <ul className="transactions__list">
                                {finance.transactions.map((t: any) => (
                                    <li className="list__transaction" key={t.id}>
                                        <img src={serverIcon} alt="transaction_icon" />
                                        <div className="transaction__details">
                                            <div className="transaction__info">
                                                <span className="transaction__goal">{t.name}</span>
                                                <span className="transaction__amount">${t.amount}</span>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </button>
                    </section>
                </section>

                {/* VIRTUAL MACHINE */}
                <section className="overview__element">
                    <article className="overview__element-header">
                        <h2 className="element__name">Virtual Machine</h2>
                        <img src={serverIcon} alt="" />
                    </article>

                    <section className="vm__details">
                        <div className="vm__details-state">
                            <p className="vm__state">Status: {virtualMachine.state}</p>
                            <span className="state__comment">OS: {virtualMachine.os}</span>
                        </div>
                        <div className="vm__details-downtime">
                            <p className="vm__downtime-last">CPU: {virtualMachine.cpu}%</p>
                            <span className="vm__downtime-duration">RAM: {virtualMachine.ram}%</span>
                        </div>
                        <div className="vm__buttons">
                            <button className="buttons__manage btn-secondary">Manage</button>
                        </div>
                    </section>
                </section>

                {/* USERS */}
                <section className="overview__element">
                    <article className="overview__element-header">
                        <h2 className="element__name">Users</h2>
                        <img src={usersIcon} alt="" />
                    </article>
                    <section>
                        <UsersChart data={users} />
                    </section>
                </section>

                {/* DOWNTIME */}
                <section className="overview__element">
                    <article className="overview__element-header">
                        <h2 className="element__name">Downtime</h2>
                        <img src={clockIcon} alt="" />
                    </article>
                    <section>
                        <DowntimeChart data={downtime} />
                    </section>
                </section>

                {/* RESOURCE USAGE */}
                <section className="overview__element">
                    <article className="overview__element-header">
                        <h2 className="element__name">Resource Usage</h2>
                        <img src={pulseIcon} alt="" />
                    </article>
                    <section>
                        <ResourceUsageChart
                            cpu={resourceUsage.cpu}
                            memory={resourceUsage.memory}
                            ram={resourceUsage.ram}
                        />
                    </section>
                </section>
            </div>
        </section>
    )
}