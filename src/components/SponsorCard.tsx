import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { UserCheck, Users, HandHeart, Star } from "lucide-react";

interface SponsorCardProps {
  name: string;
  age: number;
  image: string;
  story: string;
  funded: number;
  delay?: number;
}

const SponsorCard = ({ name, age, image, story, funded, delay = 0 }: SponsorCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-foreground">{name}</h3>
        <p className="text-muted-foreground text-sm mt-0.5">Age {age}</p>
        <p className="text-muted-foreground text-sm mt-2 line-clamp-2">{story}</p>

        {/* Funding progress */}
        <div className="mt-4">
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span className="text-muted-foreground">Funding progress</span>
            <span className="text-primary">{funded}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-cta rounded-full transition-all duration-1000"
              style={{ width: `${funded}%` }}
            />
          </div>
        </div>

        <Button variant="cta" className="w-full mt-4" size="sm">
<UserCheck className="w-4 h-4" />
          Sponsor {name.split(" ")[0]}
        </Button>
      </div>
    </motion.div>
  );
};

export default SponsorCard;
