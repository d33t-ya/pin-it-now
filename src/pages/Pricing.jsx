import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Sparkles, Zap, Crown } from "lucide-react";
import { motion } from "framer-motion";
import GradientBackground from "../components/GradientBackground";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for casual event discovery",
    icon: Sparkles,
    color: "from-blue-400 to-purple-400",
    features: [
      "Browse all events",
      "React to events",
      "Save up to 10 events",
      "Basic search filters",
      "Mobile app access"
    ]
  },
  {
    name: "Pro",
    price: "$4.99",
    period: "per month",
    description: "For event enthusiasts",
    icon: Zap,
    color: "from-purple-400 to-pink-400",
    popular: true,
    features: [
      "Everything in Free",
      "Unlimited saved events",
      "Advanced filters",
      "Priority support",
      "Calendar sync",
      "Event reminders",
      "Ad-free experience"
    ]
  },
  {
    name: "Organizer",
    price: "$9.99",
    period: "per month",
    description: "For event creators and organizations",
    icon: Crown,
    color: "from-pink-400 to-orange-400",
    features: [
      "Everything in Pro",
      "Post unlimited events",
      "Event analytics dashboard",
      "Custom branding",
      "Featured event placement",
      "Attendee insights",
      "Direct messaging",
      "Priority event support"
    ]
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      <GradientBackground />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-16 h-16 mx-auto text-purple-500 dark:text-purple-400" />
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your event discovery journey
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none rounded-2xl px-4 py-1">
                    ⭐ Most Popular
                  </Badge>
                </div>
              )}
              
              <Card className={`clay-card rounded-3xl h-full ${plan.popular ? 'border-4 border-purple-400 dark:border-purple-600' : 'border-transparent'}`}>
                <CardHeader className="text-center pb-8 pt-8">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center clay-button`}>
                    <plan.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <CardTitle className="text-3xl text-gray-800 dark:text-gray-200 mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <div className="mb-4">
                    <span className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">
                      / {plan.period}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={createPageUrl("RoleSelection")} className="block">
                    <Button 
                      className={`w-full rounded-2xl py-6 text-lg ${
                        plan.popular 
                          ? 'clay-button text-white' 
                          : 'bg-white/80 dark:bg-slate-800/80 border-2 border-purple-300 dark:border-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/30'
                      }`}
                    >
                      {plan.name === "Free" ? "Get Started" : `Choose ${plan.name}`}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          className="clay-card rounded-3xl p-8 md:p-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">
                Can I upgrade or downgrade anytime?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Yes! You can change your plan at any time. Changes take effect immediately.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We accept all major credit cards, PayPal, and Apple Pay.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">
                Is there a free trial?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                The Free plan is available forever! Pro and Organizer plans offer a 7-day trial.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">
                Can I cancel anytime?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Absolutely. Cancel anytime with no questions asked. No hidden fees.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Badge({ children, className }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${className}`}>
      {children}
    </span>
  );
}