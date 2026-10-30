import HeroSection from "@/components/prompt/hero-section";
import OptimizationResult from "@/components/prompt/optimization-result";
import PromptEditor from "@/components/prompt/prompt-editor";
import PromptHistory from "@/components/prompt/prompt-history";

export default function Page() {
   return (
      <main className="w-full">
         <HeroSection />
         <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 pb-16 space-y-8">
            <div id="prompt-editor" className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch lg:h-145 xl:h-155">
               <PromptEditor />
               <OptimizationResult />
            </div>
            <PromptHistory />
         </div>
      </main>
   );
}
