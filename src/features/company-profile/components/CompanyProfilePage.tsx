import { useState, type FormEvent, useEffect } from "react";
import { useCompanyProfile } from "../hooks/useCompanyProfile";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./CompanyProfilePage.module.css";

export function CompanyProfilePage() {
  const { company, isLoading, isSaving, save } = useCompanyProfile("demo-company");
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [employeeCount, setEmployeeCount] = useState("");
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    if (company) {
      setName(company.name);
      setIndustry(company.industry ?? "");
      setEmployeeCount(company.employeeCount?.toString() ?? "");
    }
  }, [company]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await save({
      name,
      industry: industry || undefined,
      employeeCount: employeeCount ? Number(employeeCount) : undefined,
    });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  }

  if (isLoading) return <p>Cargando perfil...</p>;

  return (
    <PageShell maxWidth={480}>
      <PageHeader
        title="Perfil de la empresa"
        subtitle="Información básica de tu organización"
        breadcrumb="Gestión"
      />

      <Card>
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="companyName">Nombre de la empresa</label>
            <input
              id="companyName"
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="industry">Industria</label>
            <input
              id="industry"
              className={styles.input}
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="employees">Cantidad de empleados</label>
            <input
              id="employees"
              type="number"
              min="1"
              className={styles.input}
              value={employeeCount}
              onChange={(e) => setEmployeeCount(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Guardando..." : "Guardar"}
            </Button>
            {savedMessage && <span className={styles.success}>Guardado ✓</span>}
          </div>
        </form>
      </Card>
    </PageShell>
  );
}
