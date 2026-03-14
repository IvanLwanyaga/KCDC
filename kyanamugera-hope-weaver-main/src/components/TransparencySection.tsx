import AnimatedSection from "./AnimatedSection";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Education Programs", value: 45, color: "hsl(153, 42%, 30%)" },
  { name: "Healthcare", value: 25, color: "hsl(13, 65%, 62%)" },
  { name: "Mentorship", value: 15, color: "hsl(30, 88%, 67%)" },
  { name: "Community Development", value: 10, color: "hsl(153, 42%, 45%)" },
  { name: "Administration", value: 5, color: "hsl(40, 20%, 70%)" },
];

const TransparencySection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Transparency</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Where Your Money Goes
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            95% of all donations go directly to our programs. We believe in full transparency with our supporters.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <AnimatedSection>
            <div className="w-full max-w-xs mx-auto" style={{ height: 280 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={110}
                    dataKey="value"
                    strokeWidth={2}
                    stroke="hsl(43, 33%, 98%)"
                  >
                    {data.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, ""]}
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid hsl(40, 20%, 88%)",
                      fontSize: "14px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-4">
              {data.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <div className="flex-1 flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                    <span className="text-sm font-bold text-foreground">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default TransparencySection;
