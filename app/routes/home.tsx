import { useEffect } from "react";
import Navbar from "~/components/navbar";
import { resumes } from "~/constants";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/resumecard";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart application tracking and analyzing platform" },
  ];
}

export default function Home() {
  const {  auth } = usePuterStore();
  const navigate = useNavigate();
  
      useEffect(() => {
          if(auth.isAuthenticated) navigate('/auth?next=/');
      }, [auth.isAuthenticated])
  return (
    <main>
      <Navbar />
      {/* {window.puter.ai.chat()} */}


      <section className="bg-[url('/images/bg-main.svg')] bg-cover bg-center min-h-screen flex flex-col items-center gap-12 py-12">
        <div className="page-heading py-16">
          <h1>Track your applications and Resume Ratings</h1>
          <h2>Review your submissions and check AI-powered feedback.</h2>
        </div>
      
      {resumes.length > 0 &&(
        <div className="resumes-section">
          {resumes.map((resume) => (
        <ResumeCard key={resume.id} resume={resume}/>
      ))}

        </div>
      )}
      </section>
    </main>
  )
}
