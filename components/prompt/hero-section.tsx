import { Badge } from "@/components/ui/badge"

const HeroSection = () => {
   return (
      <div className="mx-auto max-w-4xl text-center py-6 sm:py-8 px-4">
         <Badge className="text-primary bg-primary/20 h-6 px-3 text-xs font-semibold tracking-wider">
            AI PROMPT WORKSPACE
         </Badge>
         <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-3">
            Turn simple ideas into <span className="text-primary">powerful prompts.</span>
         </h1>
         <p className="mt-2 text-sm sm:text-base text-muted-foreground">
            Write less. Guide AI better. Get production-ready prompts that match your intent.
         </p>
      </div>
   );
};

export default HeroSection