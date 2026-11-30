"use client";

import { pricing, takeawayEuros } from "@/lib/site-data";
import { useLanguage } from "./language";

export function PriceTable() {
  const { language, t } = useLanguage();
  const format = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "EUR",
  });

  return (
    <div className="pricing-panel" id="precos" data-reveal>
      <table>
        <caption className="display-title">{t.pricing}</caption>
        <thead>
          <tr><th scope="col">{t.rate}</th><th scope="col">{t.price}</th></tr>
        </thead>
        {pricing.map(({ schedules, euros, childrenEuros }) => (
          <tbody key={schedules[0].days.en}>
            <tr>
              <th scope="rowgroup">
                <ul className="pricing-schedules">
                  {schedules.map(({ days, meal }) => (
                    <li key={days.en}>
                      <span className="pricing-days">{days[language]}</span>
                      <span className="pricing-meal">{t[meal]}</span>
                    </li>
                  ))}
                </ul>
              </th>
              <td>{format.format(euros)}</td>
            </tr>
            <tr className="children-price">
              <th scope="row">{t.childrenRate}</th>
              <td>{format.format(childrenEuros)}</td>
            </tr>
          </tbody>
        ))}
        <tbody>
          <tr>
            <th scope="row">
              <span className="pricing-days">{t.takeaway}</span>
              <span className="pricing-meal">{t.perBox}</span>
            </th>
            <td>{format.format(takeawayEuros)}</td>
          </tr>
        </tbody>
      </table>
      <p className="pricing-note">{t.holidayNote}</p>
    </div>
  );
}
