import { Toaster } from "@/components/ui/sonner";
import { StudyOrganizerPage } from "./pages/StudyOrganizerPage";

export default function App() {
  return (
    <>
      <StudyOrganizerPage />
      <Toaster position="bottom-right" richColors />
    </>
  );
}
