/**
 * Option data shared by the bespoke landing pages and the inquiry form.
 * Moved out of app/(frontend)/custom/[type]/_client.tsx unchanged, so the
 * (now server-rendered) landing pages and the client-side form read one list.
 */
import {
  ArrowRight, Sparkles, Heart, Zap, Clock, Hexagon, Sun, Diamond, HelpCircle,
  LayoutGrid, ChevronUp, ChevronDown, Square, Flame, Link, Waves, Shield, Type, Pen, Star, MapPin,
  MessageSquare, Paintbrush, Crown, Circle, Layers, ShieldCheck, CircleDot, Droplet, Gem,
  MinusCircle, Calendar, CalendarDays, CalendarCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const pieceTypeOptions: { value: string; label: string; icon: LucideIcon; subtitle: string }[] = [
  { value: 'engagement-rings', label: 'Engagement Rings', icon: Diamond, subtitle: 'Begin your forever' },
  { value: 'rings', label: 'Ring', icon: Circle, subtitle: 'Statement, band, signet & more' },
  { value: 'chains', label: 'Chain', icon: Link, subtitle: 'Cuban, rope, franco & more' },
  { value: 'pendants', label: 'Pendant', icon: Layers, subtitle: 'Initial, name, symbol & more' },
  { value: 'earrings', label: 'Earrings', icon: CircleDot, subtitle: 'Studs, hoops, drops & more' },
  { value: 'bracelets', label: 'Bracelet', icon: Gem, subtitle: 'Tennis, bangle, cuff & more' },
  { value: 'grillz', label: 'Grillz', icon: Flame, subtitle: 'Bold precious metal statements' },
  { value: 'other', label: 'Other', icon: HelpCircle, subtitle: 'Something unique, tell us more' },
]

// `seoNoun` is the singular service phrase used in the two section headings
// that carry the keyword (Styles and FAQs). Singular reads naturally in a
// heading ("Custom Engagement Ring Styles"), where the plural page title does
// not. Deliberately excludes the city: the H1 already carries "in <city>", and
// repeating it down the page is the heading-stuffing pattern we avoid.
export const typeConfig: Record<string, { title: string; subtitle: string; seoNoun?: string; styles: string[]; metals: string[] }> = {
  'engagement-rings': {
    title: 'Custom Engagement Rings',
    seoNoun: 'Custom Engagement Ring',
    subtitle: 'Begin your forever with a ring as unique as your love story',
    styles: ['Classic', 'Modern', 'Vintage', 'Art Deco', 'Halo', 'Solitaire', 'Bridal', 'Other'],
    metals: ['Platinum', '18K Gold', '14K Gold', '10K Gold', 'Silver', 'Other'],
  },
  'grillz': {
    title: 'Custom Grillz',
    seoNoun: 'Custom Grillz',
    subtitle: 'Bold statements crafted in precious metal',
    styles: ['Full Set', 'Top 6', 'Bottom 6', 'Single Tooth', 'Fangs', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'chains': {
    title: 'Custom Chains',
    seoNoun: 'Custom Chain',
    subtitle: 'Wearable art, crafted to your specifications',
    styles: ['Miami Cuban', 'Rope', 'Franco', 'Figaro', 'Box Chain', 'Tennis', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'pendants': {
    title: 'Custom Pendants',
    seoNoun: 'Custom Pendant',
    subtitle: 'Your story, beautifully told',
    styles: ['Initial', 'Name', 'Symbol', 'Religious', 'Custom Design and/or Logo Design', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'rings': {
    title: 'Custom Rings',
    seoNoun: 'Custom Ring',
    subtitle: 'Unique rings designed just for you',
    styles: ['Statement', 'Band', 'Signet', 'Stackable', 'Custom Design and/or Logo Design', 'Everyday/Essentials', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'earrings': {
    title: 'Custom Earrings',
    seoNoun: 'Custom Earring',
    subtitle: 'Elegant earrings crafted to perfection',
    styles: ['Studs', 'Hoops', 'Drops', 'Chandeliers', 'Custom Design and/or Logo Design', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'bracelets': {
    title: 'Custom Bracelets',
    seoNoun: 'Custom Bracelet',
    subtitle: 'Exquisite bracelets tailored to your style',
    styles: ['Tennis', 'Chain', 'Bangle', 'Cuff', 'Custom Design and/or Logo Design', 'Other'],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
  'wedding-bands': {
    title: 'Custom Wedding Bands',
    seoNoun: 'Custom Wedding Band',
    subtitle: 'Bands as timeless as your vow, handcrafted to match your ring',
    styles: ['Classic Band', 'Comfort Fit', 'Eternity', 'Half-Eternity', 'Men\'s Band', 'Engraved', 'Contour / Shaped', 'Stackable', 'Other'],
    metals: ['Platinum', '18K Gold', '14K Gold', '10K Gold', 'Silver', 'Other'],
  },
  'other': {
    title: 'Custom Piece',
    subtitle: 'Tell us about your dream piece, and we\'ll bring it to life',
    styles: [],
    metals: ['10K Gold', '14K Gold', '18K Gold', 'Platinum', 'Silver', 'Other'],
  },
}

export const styleIcons: Record<string, Record<string, LucideIcon>> = {
  'engagement-rings': {
    Classic: Heart, Modern: Zap, Vintage: Clock, 'Art Deco': Hexagon,
    Halo: Sun, Solitaire: Diamond, Bridal: Crown, Other: HelpCircle,
  },
  'grillz': {
    'Full Set': LayoutGrid, 'Top 6': ChevronUp, 'Bottom 6': ChevronDown,
    'Single Tooth': Square, Fangs: Flame, Other: HelpCircle,
  },
  'chains': {
    'Miami Cuban': Link, Rope: Waves, Franco: Shield,
    Figaro: Circle, 'Box Chain': Square, Tennis: Gem, Other: HelpCircle,
  },
  'pendants': {
    Initial: Type, Name: Pen, Symbol: Star,
    Religious: Sparkles, 'Custom Design and/or Logo Design': Paintbrush, Other: HelpCircle,
  },
  'rings': {
    Statement: Crown, Band: Circle, Signet: Shield, Stackable: Layers,
    'Custom Design and/or Logo Design': Paintbrush, 'Everyday/Essentials': Sun, Other: HelpCircle,
  },
  'earrings': {
    Studs: CircleDot, Hoops: Circle, Drops: Droplet,
    Chandeliers: Sparkles, 'Custom Design and/or Logo Design': Paintbrush, Other: HelpCircle,
  },
  'bracelets': {
    Tennis: Gem, Chain: Link, Bangle: Circle,
    Cuff: Shield, 'Custom Design and/or Logo Design': Paintbrush, Other: HelpCircle,
  },
  'wedding-bands': {
    'Classic Band': Circle, 'Comfort Fit': CircleDot, Eternity: Sparkles,
    'Half-Eternity': Star, 'Men\'s Band': Shield, Engraved: Pen,
    'Contour / Shaped': Waves, Stackable: Layers, Other: HelpCircle,
  },
}

export const sizeConfig: Record<string, { label: string; placeholder: string }> = {
  'engagement-rings': { label: 'Ring Size', placeholder: 'e.g., Size 7' },
  'rings': { label: 'Ring Size', placeholder: 'e.g., Size 7' },
  'wedding-bands': { label: 'Ring Size', placeholder: 'e.g., Size 7' },
  'chains': { label: 'Chain Length', placeholder: 'e.g., 22 inches' },
  'pendants': { label: 'Chain Length (optional)', placeholder: 'e.g., 18 inches' },
  'bracelets': { label: 'Wrist Size', placeholder: 'e.g., 7.5 inches' },
  'earrings': { label: 'Size Preference (optional)', placeholder: 'e.g., 1 inch hoops' },
  'grillz': { label: 'Teeth Info', placeholder: 'e.g., Top 6 teeth, mold kit needed' },
  'other': { label: 'Size / Dimensions', placeholder: 'e.g., describe your dimensions' },
}

export const stoneOptions: { name: string; icon: LucideIcon; color: string }[] = [
  { name: 'Diamond', icon: Diamond, color: 'text-white' },
  { name: 'Sapphire', icon: Gem, color: 'text-blue-400' },
  { name: 'Ruby', icon: Gem, color: 'text-red-400' },
  { name: 'Emerald', icon: Gem, color: 'text-emerald-400' },
  { name: 'Other', icon: HelpCircle, color: 'text-glacier-grey' },
  { name: 'None', icon: MinusCircle, color: 'text-stone' },
]

export const stoneShapeOptions: { name: string; icon: LucideIcon }[] = [
  { name: 'Round', icon: Circle },
  { name: 'Princess', icon: Square },
  { name: 'Oval', icon: CircleDot },
  { name: 'Emerald', icon: Hexagon },
  { name: 'Cushion', icon: Shield },
  { name: 'Pear', icon: Droplet },
  { name: 'Marquise', icon: Diamond },
  { name: 'Radiant', icon: Sun },
  { name: 'Asscher', icon: Layers },
  { name: 'Heart', icon: Heart },
  { name: 'Trillion', icon: Flame },
  { name: 'Baguette', icon: MinusCircle },
  { name: 'Other', icon: HelpCircle },
]

export const metalSwatches: Record<string, string> = {
  'Platinum': 'linear-gradient(135deg, #E5E4E2 0%, #BCC6CC 50%, #A0A0A0 100%)',
  '10K Gold': 'linear-gradient(135deg, #D4A437 0%, #C49A2E 50%, #AA8525 100%)',
  '14K Gold': 'linear-gradient(135deg, #E8B923 0%, #D4A437 50%, #B8942A 100%)',
  '18K Gold': 'linear-gradient(135deg, #FFD700 0%, #E8B923 50%, #D4A437 100%)',
  'Silver': 'linear-gradient(135deg, #D0D0D0 0%, #B0B0B0 50%, #969696 100%)',
  'Other': 'linear-gradient(135deg, #8B8B8B 0%, #6B6B6B 50%, #505050 100%)',
}

export const goldColorOptions = [
  { label: 'Yellow Gold', gradient: 'linear-gradient(135deg, #FFD700 0%, #E8B923 50%, #D4A437 100%)', shadow: 'rgba(255, 215, 0, 0.35)' },
  { label: 'White Gold', gradient: 'linear-gradient(135deg, #F0F0F0 0%, #D4D4D4 50%, #B8B8B8 100%)', shadow: 'rgba(200, 200, 200, 0.35)' },
  { label: 'Rose Gold', gradient: 'linear-gradient(135deg, #F4C2C2 0%, #D4A0A0 50%, #B76E79 100%)', shadow: 'rgba(183, 110, 121, 0.35)' },
]

export const budgetOptions = [
  { value: '$1,000-$2,500', label: '$1,000 - $2,500', tier: 1 },
  { value: '$2,500-$5,000', label: '$2,500 - $5,000', tier: 2 },
  { value: '$5,000-$10,000', label: '$5,000 - $10,000', tier: 3 },
  { value: '$10,000+', label: '$10,000+', tier: 4 },
  { value: '$50,000+', label: '$50,000+', tier: 5 },
]

export const timelineOptions: { value: string; label: string; icon: LucideIcon; desc: string }[] = [
  { value: 'As soon as possible', label: 'As Soon As Possible', icon: Zap, desc: 'Rush priority' },
  { value: 'No rush', label: 'No Rush', icon: Clock, desc: 'Take your time' },
  { value: '1-2 months', label: '1-2 Months', icon: Calendar, desc: 'Standard timeline' },
  { value: '3-6 months', label: '3-6 Months', icon: CalendarDays, desc: 'Flexible timeline' },
  { value: 'Specific date', label: 'Specific Date', icon: CalendarCheck, desc: "We'll coordinate a date" },
]

export const globalWhyCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: 'Made in Toronto', text: 'Every piece is crafted entirely in-house in Toronto. No outsourcing and no middlemen.' },
  { icon: Diamond, title: 'Ethically Sourced', text: 'Natural and lab-grown diamonds, conflict-free sapphires, rubies, and emeralds.' },
  { icon: MessageSquare, title: 'One-on-One Design', text: 'Personal consultation from concept to CAD rendering to finished piece.' },
  { icon: ShieldCheck, title: 'Premium Materials', text: '10K-18K gold, platinum, and sterling silver with optional gemstones.' },
]

export const servicePricing: Record<string, { minPrice: number; maxPrice?: number; serviceType: string }> = {
  'engagement-rings': { minPrice: 1000, maxPrice: 50000, serviceType: 'Custom Engagement Ring Design' },
  'rings': { minPrice: 1000, maxPrice: 25000, serviceType: 'Custom Ring Design' },
  'wedding-bands': { minPrice: 900, maxPrice: 15000, serviceType: 'Custom Wedding Band Design' },
  'pendants': { minPrice: 1000, maxPrice: 20000, serviceType: 'Custom Pendant Design' },
  'chains': { minPrice: 1000, maxPrice: 30000, serviceType: 'Custom Chain Design' },
  'earrings': { minPrice: 1000, maxPrice: 20000, serviceType: 'Custom Earring Design' },
  'bracelets': { minPrice: 1000, maxPrice: 25000, serviceType: 'Custom Bracelet Design' },
  'grillz': { minPrice: 500, maxPrice: 25000, serviceType: 'Custom Grillz Design' },
}
