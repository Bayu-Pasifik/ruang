import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP);

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isCoarse = () => window.matchMedia('(pointer: coarse)').matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
