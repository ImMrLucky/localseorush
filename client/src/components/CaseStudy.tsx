import { Card, CardContent } from "@/components/ui/card";
import { ArrowDownRight, TrendingUp, DollarSign, MousePointerClick } from "lucide-react";
import { motion } from "framer-motion";

export default function CaseStudy() {
  return (
    <section id="case-study" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4" />
              <span>Real Client Results</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
              We Slashed Ad Costs by <span className="text-primary">85%</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              For a local service business, we completely restructured their Google Ads campaign. 
              By focusing on high-intent local keywords and optimizing landing page conversions, 
              we didn't just get more clicks—we got the <em>right</em> clicks for a fraction of the cost.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="border-l-4 border-l-red-500 shadow-sm bg-slate-50/50">
                <CardContent className="p-6">
                  <div className="text-sm text-slate-500 font-medium mb-1">Industry Average CPC</div>
                  <div className="text-3xl font-bold text-slate-400 line-through decoration-red-500/50 flex items-center gap-1">
                    <DollarSign className="w-5 h-5" />
                    10.00
                  </div>
                  <div className="text-xs text-red-500 mt-2 font-medium">Expensive & Low Intent</div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary shadow-lg bg-white transform sm:-translate-y-4 transition-transform hover:-translate-y-6 duration-300">
                <CardContent className="p-6">
                  <div className="text-sm text-primary font-bold mb-1">Our Optimized CPC</div>
                  <div className="text-4xl font-bold text-slate-900 flex items-center gap-1">
                    <DollarSign className="w-6 h-6 text-primary" />
                    1.48
                  </div>
                  <div className="flex items-center gap-1 text-xs text-primary mt-2 font-bold">
                    <ArrowDownRight className="w-3 h-3" />
                    85% Cost Reduction
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="order-1 lg:order-2 bg-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
             {/* Abstract Visualization of the Drop */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full pointer-events-none" />
            
            <div className="relative z-10 space-y-8">
              <div className="flex items-center justify-between text-white/80 border-b border-white/10 pb-4">
                <span className="font-mono text-sm">CAMPAIGN_PERFORMANCE</span>
                <MousePointerClick className="w-5 h-5" />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-slate-300">
                    <span>Before Optimization</span>
                    <span className="text-red-400">$10.00 / click</span>
                  </div>
                  <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500/50 w-[100%]"></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold text-white">
                    <span className="flex items-center gap-2">
                      After Optimization
                      <span className="bg-primary text-[10px] text-white px-2 py-0.5 rounded-full">LIVE</span>
                    </span>
                    <span className="text-primary">$1.48 / click</span>
                  </div>
                  <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "14.8%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                   <div className="text-2xl font-bold text-white">3.5x</div>
                   <div className="text-xs text-slate-400 mt-1">ROI Increase</div>
                </div>
                <div>
                   <div className="text-2xl font-bold text-white">125%</div>
                   <div className="text-xs text-slate-400 mt-1">Conv. Rate</div>
                </div>
                <div>
                   <div className="text-2xl font-bold text-white">Top 3</div>
                   <div className="text-xs text-slate-400 mt-1">Map Pack</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
