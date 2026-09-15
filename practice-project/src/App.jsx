import React from 'react'
import Card from './assets/components/card'

const App = () => {

  const profiles = [
  {
    bgImage:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    name: "Alexandar",
    designation: "3D MOTION DESIGNER",
    expert: "Blender Expert",
    skills: "5+ Skills",
    rating: "4.8",
    moneyEarned: "$65K+",
    hourlyRate: "$50/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    name: "Sophia",
    designation: "UI/UX DESIGNER",
    expert: "Figma Expert",
    skills: "8+ Skills",
    rating: "4.9",
    moneyEarned: "$72K+",
    hourlyRate: "$45/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    name: "Michael",
    designation: "FULL STACK DEVELOPER",
    expert: "React Expert",
    skills: "10+ Skills",
    rating: "4.8",
    moneyEarned: "$85K+",
    hourlyRate: "$60/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    name: "Olivia",
    designation: "GRAPHIC DESIGNER",
    expert: "Photoshop Expert",
    skills: "7+ Skills",
    rating: "4.7",
    moneyEarned: "$54K+",
    hourlyRate: "$35/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    name: "Daniel",
    designation: "MOTION GRAPHICS ARTIST",
    expert: "After Effects Expert",
    skills: "6+ Skills",
    rating: "4.9",
    moneyEarned: "$91K+",
    hourlyRate: "$55/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80",
    name: "Emma",
    designation: "FRONTEND DEVELOPER",
    expert: "React Expert",
    skills: "9+ Skills",
    rating: "4.8",
    moneyEarned: "$68K+",
    hourlyRate: "$48/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    name: "James",
    designation: "3D ARTIST",
    expert: "Blender Expert",
    skills: "6+ Skills",
    rating: "4.6",
    moneyEarned: "$49K+",
    hourlyRate: "$40/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80",
    name: "Charlotte",
    designation: "PRODUCT DESIGNER",
    expert: "Figma Expert",
    skills: "8+ Skills",
    rating: "4.9",
    moneyEarned: "$78K+",
    hourlyRate: "$52/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=300&q=80",
    name: "William",
    designation: "BACKEND DEVELOPER",
    expert: "Node.js Expert",
    skills: "11+ Skills",
    rating: "4.8",
    moneyEarned: "$82K+",
    hourlyRate: "$58/hr"
  },

  {
    bgImage:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    profileImage:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    name: "Amelia",
    designation: "ILLUSTRATOR",
    expert: "Illustrator Expert",
    skills: "7+ Skills",
    rating: "4.7",
    moneyEarned: "$57K+",
    hourlyRate: "$38/hr"
  }
];


  return (
    <div className='parent'>
        {profiles.map(function(elem, idx){
            return <div key={idx}>
              <Card bglogo = {elem.bgImage} profile = {elem.profileImage} name = {elem.name} desg = {elem.designation} expert = {elem.expert} skills = {elem.skills} rating = {elem.rating} earned = {elem.moneyEarned} rate = {elem.hourlyRate} />
            </div>
          })
        }
    </div>
  )
}

export default App