/**
 * GreetingMessage Component
 *
 * Rose 写给 Allen 的圣诞祝福，显示在开场文字出现之后、圣诞树全程。
 * 位置在屏幕上方，不挡中间的粒子标题和圣诞树，也不挡底部的操作提示。
 */
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

const MESSAGE = '亲爱的老公，圣诞节快乐，每个节日都有我ଘ(੭ˊᵕˋ)੭🎄';

export const GreetingMessage: React.FC = () => {
    const landingPhase = useStore((state) => state.landingPhase);
    const isVisible =
        landingPhase === 'text' ||
        landingPhase === 'morphing' ||
        landingPhase === 'tree';

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    key="greeting-message"
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="fixed top-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none select-none px-4 w-full flex justify-center"
                >
                    <p
                        className="text-center text-[15px] leading-relaxed sm:text-lg text-amber-50"
                        style={{
                            textShadow:
                                '0 1px 8px rgba(0,0,0,0.9), 0 0 18px rgba(255,215,0,0.35)',
                            maxWidth: '92vw',
                        }}
                    >
                        {MESSAGE}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GreetingMessage;
