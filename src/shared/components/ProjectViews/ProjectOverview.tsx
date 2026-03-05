import React from "react";
import transactionIcon from '@/assets/images/transaction_icon.jpg'


export default function ProjectOverview(){

    return(
        <section className="view-container">
            <div className="overview__container">
                <section className="overview__project">
                    <article className="overview__project-details">
                        <h2 className="project__project-name">Project Name</h2>
                        <p className="project__description">Описание</p>
                        <span className="project__time">Время на платформе</span>
                    </article>
                    <section className="project__plan">
                        <span className="plan__header">plan</span>
                        <h2 className="plan__type">Enterprise</h2>
                        <div className="plan__details">
                            <div className="plan__billing">
                                <span className="billing__billing-annual">299.99$ annualy</span>
                                <span className="billing__billing-monthly">25$ / month</span>
                            </div>
                            <button className="billing__button-change" id="changePlan">Change plan</button>
                        </div>
                    </section>
                </section>
                <section className="overview__finance">
                    <article className="finance__spendings">
                        <span>500 000$</span><span>Total spent</span>
                    </article>
                    <section className="finance__transactions">
                        <span>Recent Transactions</span>
                        <button className="transactions__button-window">
                            <ul className="transactions__list">
                                <li className="list__transaction">
                                    <img src={transactionIcon} alt='transaction_icon_vm' />
                                    <div className="transaction__details">
                                        <div className="transaction__info">
                                            <span className="transaction__goal">VM Instance #1234</span>
                                            <span className="transaction__amount">$1,250</span>
                                        </div>
                                        <p className="transaction__date">01.03.2026</p>
                                    </div>
                                </li>
                                <li className="list__transaction">
                                    <img src={transactionIcon} alt='transaction_icon_vm' />
                                    <div className="transaction__details">
                                        <div className="transaction__info">
                                            <span className="transaction__goal">VM Instance #1234</span>
                                            <span className="transaction__amount">$1,250</span>
                                        </div>
                                        <p className="transaction__date">01.03.2026</p>
                                    </div>
                                </li>
                                <li className="list__transaction">
                                    <img src={transactionIcon} alt='transaction_icon_vm' />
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
                <section className="overview__vm">
                    <article className="overview__vm-header">
                        <h2 className="vm__header-name">Virtual Machine</h2>
                        <img src={transactionIcon} alt="" />
                    </article>
                    <section className="vm__details">
                        <div className="vm__details-state">
                            <p className="vm__state">Active</p>
                            <span className="state__comment">
                                all up and runnin' smooth
                            </span>
                        </div>
                        <div className="vm__details-downtime">
                            <p className="vm__downtime-last">01.02.2026 12:10</p>
                            <span className="vm__downtime-duration">
                                1min 12sec
                            </span>
                        </div>
                        <div className="vm__buttons">
                            <button className="buttons__manage"></button>
                        </div>
                    </section>
                </section>
            </div>
        </section>
    )
}

//  <article className="project__info">
//                             <h2 className="project__project-name">Project Name</h2>
//                             <p className="project__description">Описание</p>
//                             <span className="project__time">Время на платформе</span>
//                         </article>
//                         <section className="project__plan">
//                             <span className="plan__header">plan</span>
//                             <h2 className="plan__type">Enterprise</h2>
//                             <div className="plan__info">
//                                 <div className="plan__billing">
//                                     <span className="billing__billing-annual">299.99$ annualy</span>
//                                     <span className="billing__billing-monthly">25$ / month</span>
//                                 </div>
//                                 <button className="billing__button-change" id="changePlan">Change plan</button>
//                             </div>
//                         </section>