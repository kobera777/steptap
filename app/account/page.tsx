import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobifitnessWidget } from "@/components/mobifitness/MobifitnessWidget";
import "./account.css";

export const metadata: Metadata = {
  title: "Личный кабинет",
  description: "Личный кабинет STEP TAP: ваши записи, абонементы и история посещений.",
};

export default function AccountPage() {
  return (
    <main className="ac-page">
      <SiteHeader />

      <section className="ac-hero">
        <h1>ЛИЧНЫЙ КАБИНЕТ</h1>
        <p>
          Войдите по номеру телефона, который указан в школе и в приложении STEP TAP. Код
          придёт в SMS.
        </p>
      </section>

      <section className="ac-widget">
        <MobifitnessWidget type="personal" />
      </section>

      <SiteFooter />
    </main>
  );
}
