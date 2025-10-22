import { user, location, server, check, author1, author2, author3, author } from "../assets";
import { netflix, discord, spotify, reddit } from "../assets";

export const navLinks = [
    { href: "#about-us", label: "About Us" },
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#help", label: "Help" },
];

export const abouts = [
    { imgURL: user, title: "90+", description: "Users" },
    { imgURL: location, title: "30+", description: "Location" },
    { imgURL: server, title: "50+", description: "Servers" }
]

export const features = [
    { imgURL: check, text: "Powerfull online protection." },
    { imgURL: check, text: "Internet without borders." },
    { imgURL: check, text: "Supercharged VPN" },
    { imgURL: check, text: "No specific time limits." },
]

export const pricing = [
    { title: 'Free Plan', features: ['Unlimited Bandwitch', 'Encrypted Connection', 'No Traffic Logs', 'Works on All Devices'], price: 0 },
    {
        title: 'Standart Plan', features: ['Unlimited Bandwitch', 'Encrypted Connection', 'Yes Traffic Logs', 'Works on All Devices', 'Connect Anyware'], price: 9
    },
    {
        title: 'Premium Plan', features: ['Unlimited Bandwitch', 'Encrypted Connection', 'Yes Traffic Logs', 'Works on All Devices', 'Connect Anyware', 'Get New Features'], price: 12
    },
]

export const apps = [
    { title: 'netflix', imgURL: netflix },
    { title: 'discord', imgURL: discord },
    { title: 'spotify', imgURL: spotify },
    { title: 'reddit', imgURL: reddit },
]

export const testimonials = [
    {
        name: "Viezh Robert",
        location: "Warsaw, Poland",
        rating: 4.5,
        text: "Wow... I am very happy to use this VPN, it turned out to be more than my expectations and so far there have been no problems. LaslesVPN always the best.",
        imgURL: author1,
    },
    {
        name: "Yessica Christy",
        location: "Shanxi, China",
        rating: 4.5,
        text: "I like it because I like to travel far and still can connect with high speed.",
        imgURL: author2,
    },
    {
        name: "Kim Young Jou",
        location: "Seoul, South Korea",
        rating: 4.5,
        text: "This is very unusual for my business that currently requires a virtual private network that has high security.",
        imgURL: author3,
    },
    {
        name: "Liam Patterson",
        location: "Toronto, Canada",
        rating: 5.0,
        text: "Reliable, fast, and super easy to use. I can stream and work securely from anywhere without interruptions.",
        imgURL: author,
    },
    {
        name: "Sofia Hernández",
        location: "Madrid, Spain",
        rating: 4.0,
        text: "Good connection and friendly interface. It makes me feel safe when using public Wi-Fi networks.",
        imgURL: author,
    },
    {
        name: "Arjun Mehta",
        location: "Mumbai, India",
        rating: 4.8,
        text: "Excellent performance and value for money. Customer support was quick and very helpful when I had a question.",
        imgURL: author,
    },
    {
        name: "Amelia Brown",
        location: "London, United Kingdom",
        rating: 5.0,
        text: "After trying several VPNs, this one is by far the most stable and secure. Highly recommended for remote work!",
        imgURL: author,
    },
];

export const footerLinks = [
    {
        title: 'Product', links: ['Download', 'Pricing', 'Locations', 'Server', 'Countries', 'Blog']
    },
    {
        title: 'Engage', links: ['LaslesVPN', 'FAQ', 'Tutorials', 'About Us', 'Privacy Policy', 'Terms of Service']
    },
    {
        title: 'Earn Money', links: ['Affiliate', 'Become Partner']
    }
]