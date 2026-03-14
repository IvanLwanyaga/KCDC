import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProgramCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  delay?: number;
}

const ProgramCard = ({ title, description, image, link, delay = 0 }: ProgramCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <Link to={link} className="block">
        <div className="relative overflow-hidden rounded-xl shadow-card">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="font-display text-xl font-bold text-background mb-1">{title}</h3>
            <p className="text-background/80 text-sm leading-relaxed line-clamp-2">{description}</p>
            <div className="flex items-center gap-1 mt-3 text-accent text-sm font-medium group-hover:gap-2 transition-all">
              Learn more <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProgramCard;
