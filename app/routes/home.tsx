import Navbar from "~/components/navbar";
import { resumes } from "~/constants";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/resumecard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart application tracking and analyzing platform" },
  ];
}

export default function Home() {
  return (
    <main>
      <Navbar />
      <section className="bg-[url('/images/bg-main.svg')] bg-cover bg-center min-h-screen flex items-center">
        <div className="page-heading">
          <h1>Track your applications and Resume Ratings</h1>
          <h2>Review your submissions and check AI-powered feedback.</h2>
        </div>
      </section>
      {resumes.length > 0 &&(
        <div className="resumes-section">
          {resumes.map((resume) => (
        <ResumeCard key={resume.id} resume={resume}/>
      ))}

        </div>
      )}
      
    </main>
  )
}
