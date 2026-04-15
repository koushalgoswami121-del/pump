import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Flame, Trophy, Target } from "lucide-react";
import { motion } from "motion/react";

const plans = {
  strength: [
    {
      title: "Power Builder",
      level: "Advanced",
      duration: "12 Weeks",
      focus: "Hypertrophy & Strength",
      features: ["Compound lifts focus", "Progressive overload", "Nutrition guide", "Video tutorials"],
      price: "$49",
      icon: Trophy
    },
    {
      title: "Foundations",
      level: "Beginner",
      duration: "8 Weeks",
      focus: "Form & Technique",
      features: ["Basic movements", "Mobility work", "Goal setting", "Community support"],
      price: "$29",
      icon: Target
    }
  ],
  cardio: [
    {
      title: "Metabolic Burn",
      level: "Intermediate",
      duration: "6 Weeks",
      focus: "Fat Loss & Endurance",
      features: ["HIIT sessions", "Heart rate tracking", "Meal prep plans", "Weekly check-ins"],
      price: "$39",
      icon: Flame
    }
  ]
};

export default function WorkoutPlans() {
  return (
    <section id="workouts" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-neon font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Training Programs
          </span>
          <h2 className="text-5xl md:text-7xl font-heading font-black mb-6">
            CHOOSE YOUR <span className="text-neon">PATH</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Expertly crafted workout plans tailored to your specific goals. 
            Whether you want to build massive strength or shred body fat, we have the blueprint for you.
          </p>
        </div>

        <Tabs defaultValue="strength" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-white/5 border border-white/10 p-1 rounded-none h-auto">
              <TabsTrigger 
                value="strength" 
                className="rounded-none px-8 py-3 data-[state=active]:bg-neon data-[state=active]:text-black uppercase font-bold tracking-widest"
              >
                Strength
              </TabsTrigger>
              <TabsTrigger 
                value="cardio" 
                className="rounded-none px-8 py-3 data-[state=active]:bg-neon data-[state=active]:text-black uppercase font-bold tracking-widest"
              >
                Cardio & Fat Loss
              </TabsTrigger>
            </TabsList>
          </div>

          {Object.entries(plans).map(([key, items]) => (
            <TabsContent key={key} value={key} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {items.map((plan, idx) => (
                  <motion.div
                    key={plan.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-white/5 border-white/10 rounded-none h-full flex flex-col group hover:border-neon transition-colors duration-300 relative overflow-hidden">
                      {/* Background Image for Card */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                        <img 
                          src={`https://picsum.photos/seed/${plan.title.replace(/\s+/g, '-')}/800/800?grayscale`} 
                          alt="" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <CardHeader className="p-8 relative z-10">
                        <div className="flex justify-between items-start mb-6">
                          <div className="p-3 bg-neon/10 text-neon">
                            <plan.icon className="h-8 w-8" />
                          </div>
                          <Badge variant="outline" className="border-neon text-neon rounded-none uppercase tracking-widest text-[10px]">
                            {plan.level}
                          </Badge>
                        </div>
                        <CardTitle className="text-3xl font-heading font-bold mb-2">{plan.title}</CardTitle>
                        <CardDescription className="text-white/60 uppercase tracking-widest text-xs">
                          {plan.duration} • {plan.focus}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-8 pt-0 flex-grow relative z-10">
                        <ul className="space-y-4">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-white/60 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-neon" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="p-8 pt-0 flex flex-col gap-4 relative z-10">
                        <div className="flex items-baseline gap-1 mb-2">
                          <span className="text-4xl font-heading font-black text-neon">{plan.price}</span>
                          <span className="text-white/60 text-sm uppercase tracking-widest">/ program</span>
                        </div>
                        <Button className="w-full bg-white text-black hover:bg-neon hover:text-black rounded-none font-bold py-6 transition-all duration-300">
                          GET STARTED
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
