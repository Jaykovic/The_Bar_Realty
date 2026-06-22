import { Injectable } from "@angular/core";
import { Team } from "../models/team.model";

@Injectable({
  providedIn: "root",
})
export class TeamService {
  private teams: Team[] = [
    {
      id: 1,
      name: "Silas Obekpa",
      description: `Results-driven Business Developer at Pixel and Logic Technologies, a leading tech outsourcing company. With over 4 years of experience in customer service and sales, I drive business growth, forge strategic partnerships, and deliver cutting-edge tech solutions. My expertise spans opportunity identification, relationship-building, and propelling business success in the tech landscape.`,
      location: "Abuja, Nigeria",
      imageUrl: "assets/images/Sylars.png",
      technologies: ["Data Analyst", "Power BI", "Business Development"],
      jobTitle: 'Business Developer/Data Analyst',
      tags: ["Data Analyst", "Abuja, Nigeria"],
    },
    {
      id: 2,
      name: "Ogbe Paul",
      description: `Highly skilled and creative Graphic and UI/UX Designer with expertise in branding, UI/UX, and product design. 
    Adept at developing compelling visual identities, designing marketing materials, and creating digital assets. 
                  Proven track record of enhancing brand awareness and engagement through strategic and 
                  innovative design solutions. Seeking a dynamic role where I can apply my creative and technical expertise to drive impactful design solutions within an innovative team.`,
      location: "Abuja, Nigeria",
      jobTitle: 'Branding & Social Media Manager',
      imageUrl: "assets/images/Paulo.png",
      technologies: ["Graphics Desgin", "UI/UX", "Brand Design"],
      tags: ["Developer", "Abuja, Nigeria"],
    },
    {
      id: 3,
      name: "Nnabuaku Francis",
      description: `Seasoned Product Designer focused on designing intuitive, scalable digital products that solve real user problems. 
      My work spans the entire design process from discovery and user research to interaction design, prototyping, and design system development. I thrive in cross-functional environments, 
      partnering closely with product, engineering, and business teams to turn complex challenges into clear, usable solutions. 
      I’m driven by curiosity, continuous learning, and a belief that great design sits at the intersection of usability, aesthetics, and impact.`,
      location: "Abuja, Nigeria",
      technologies: ["Product Designer", "UI/UX", "Research"],
      imageUrl: "assets/images/Francis.png",
      jobTitle: 'Product Designer',
      tags: ["Designer", "Abuja, Nigeria"],
    },
  ];

  getTeams(): Team[] {
    return this.teams;
  }

  getTeamMemberById(id: number): Team | undefined {
    return this.teams.find((p) => p.id === id);
  }
}
