import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Flame, RotateCcw, Share2 } from 'lucide-react';

interface RoastCardProps {
  name: string;
  roast: {
    title: string;
    roast: string;
    truth: string;
    whyPeopleLikeYou: string;
    oneLiner: string;
  };
  onRoastAgain: () => void;
  onShare: () => void;
  isFriend: boolean;
}

export function RoastCard({ name, roast, onRoastAgain, onShare, isFriend }: RoastCardProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-lg mx-auto"
    >
      <Card className="border-2 border-slate-200 shadow-xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-center py-6">
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-3">
              <Flame className="w-6 h-6" />
            </div>
            <CardTitle className="text-2xl font-bold">
              {isFriend ? `${name}'s` : "Your"} Roast
            </CardTitle>
          </motion.div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-lg font-bold text-red-500 mb-2">{roast.title}</h3>
            <p className="text-slate-700 text-lg leading-relaxed">{roast.roast}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
            <p className="text-sm font-semibold text-emerald-700 mb-1">The Truth</p>
            <p className="text-slate-700">{roast.truth}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm font-semibold text-blue-700 mb-1">Why People Like {isFriend ? "Them" : "You"}</p>
            <p className="text-slate-700">{roast.whyPeopleLikeYou}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-slate-900 text-white p-6 rounded-xl text-center">
            <p className="text-xl font-medium italic">"{roast.oneLiner}"</p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-3 pt-4">
            <Button
              onClick={onRoastAgain}
              variant="outline"
              className="flex-1 h-12 text-base"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Roast Again
            </Button>
            <Button
              onClick={onShare}
              className="flex-1 bg-red-500 hover:bg-red-600 h-12 text-base"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </motion.div>
        </CardContent>
      </Card>

      <div className="text-center mt-6 text-sm text-slate-500">
        <p>Screenshot this and send it to friends</p>
        <p className="mt-1">They'll hate us both</p>
      </div>
    </motion.div>
  );
}