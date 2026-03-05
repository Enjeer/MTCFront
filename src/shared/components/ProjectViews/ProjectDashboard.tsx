import React from "react";
import serverIcon from '@/assets/images/server_icon.svg'
import analyticsIcon from '@/assets/images/analytics_icon.svg'
import cardIcon from '@/assets/images/card_icon.svg'
import usersIcon from '@/assets/images/users_icon.svg'
import clockIcon from '@/assets/images/clock_icon.svg'
import pulseIcon from '@/assets/images/pulse_icon.svg'
import UsersChart from "../charts/UserChart";
import DowntimeChart from "../charts/DowntimeChart";
import ResourceUsageChart from "../charts/ResourceUsageChart";


export default function ProjectDashboard(){

    return(
        <section className="view-container">
            <div className="dashboard__container">
                <section className="dashboard__element">
                    <article className="dashboard__project-details">
                        <h2 className="project__name">Project Name</h2>
                        <p className="project__description">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    </article>
                </section>
                <section className="dashboard__element">
                    <article className="dashboard__element-header">
                        <h2 className="element__name">Users</h2>
                        <img src={usersIcon} alt="" />
                    </article>
                    <section>
                        <UsersChart />
                    </section>
                </section>
                <section className="dashboard__element">
                    <article className="finance__spendings">
                        <h2>500 000$</h2><p>Total spent</p>
                    </article>
                    <section className="finance__transactions">
                        <span>Recent Transactions</span>
                        <button className="transactions__button-window">
                            <ul className="transactions__list">
                                <li className="list__transaction">
                                    <img src={serverIcon} alt='transaction_icon_vm' />
                                    <div className="transaction__details">
                                        <div className="transaction__info">
                                            <span className="transaction__goal">VM Instance #1234</span>
                                            <span className="transaction__amount">$1,250</span>
                                        </div>
                                        <p className="transaction__date">01.03.2026</p>
                                    </div>
                                </li>
                                <li className="list__transaction">
                                    <img src={analyticsIcon} alt='transaction_icon_vm' />
                                    <div className="transaction__details">
                                        <div className="transaction__info">
                                            <span className="transaction__goal">VM Instance #1234</span>
                                            <span className="transaction__amount">$1,250</span>
                                        </div>
                                        <p className="transaction__date">01.03.2026</p>
                                    </div>
                                </li>
                                <li className="list__transaction">
                                    <img src={cardIcon} alt='transaction_icon_vm' />
                                    <div className="transaction__details">
                                        <div className="transaction__info">
                                            <span className="transaction__goal">VM Instance #1234</span>
                                            <span className="transaction__amount">$1,250</span>
                                        </div>
                                        <p className="transaction__date">01.03.2026</p>
                                    </div>
                                </li>
                            </ul>
                        </button>
                    </section>
                </section>
                <section className="dashboard__element">
                    <article className="overview__element-header">
                        <h2 className="element__name">Virtual Machine</h2>
                        <img src={serverIcon} alt="" />
                    </article>

                    <section className="vm__details">
                        <div className="vm__details-state">
                            <p className="vm__state">Status: Active</p>
                            <span className="state__comment">
                                all up and runnin' smooth
                            </span>
                        </div>
                        <div className="vm__details-downtime">
                            <p className="vm__downtime-last">Last down time: 01.02.2026 12:10</p>
                            <span className="vm__downtime-duration">
                                Duration: 1min 12sec
                            </span>
                        </div>
                        <div className="vm__buttons">
                            <button className="buttons__manage btn-secondary">Manage</button>
                        </div>
                    </section>
                </section>
                <section className="dashboard__element">
                    <article className="dashboard__element-header">
                        <h2 className="element__name">Dowmtime</h2>
                        <img src={clockIcon} alt="" />
                    </article>
                    <section>
                        <DowntimeChart />
                    </section>
                </section>
                <section className="dashboard__element">
                    <article className="dashboard__element-header">
                        <h2 className="element__name">Resource Usage</h2>
                        <img src={pulseIcon} alt="" />
                    </article>
                    <section>
                        <ResourceUsageChart />
                    </section>
                </section>
            </div>
        </section>
    )
}