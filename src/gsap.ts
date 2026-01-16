"use client";

import React, { ReactNode, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function aTextReveal(targetedElem : Element | HTMLElement | null  , triggeredElem : Element | null | HTMLElement = null  , markers : boolean = false ) {

    const split = new SplitText(targetedElem, {
        type: "words",
    });

    gsap.set(split.words, {
        overflow: "hidden",
        lineHeight: 1,
    });


    if (targetedElem instanceof HTMLElement) {
        targetedElem.style.opacity = '1'
    }

    gsap.from(split.words, {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: {
            trigger: triggeredElem ?? targetedElem,
            start: "top 80%",
            toggleActions: "play none none reverse",
            markers: markers
        },
    });
}

export function aWhyUsCard(targetedElem : Element, triggeredElem : Element | null = null  , markers : boolean = false) {
    gsap.from(targetedElem, {
        opacity: 0,
        y: 200,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
            trigger: triggeredElem ?? targetedElem, // parent container
            start: 'top 75%',
            // scrub: 3,
            toggleActions: 'play none none reverse',
            markers: markers
        }
    });
}