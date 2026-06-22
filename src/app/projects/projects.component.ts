import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
 projects = [
  {
    title: '2x3 Bedroom with BQ',
    location: 'Lugbe, Abuja',
    image: 'assets/images/1.png',
    status: 'available'
  },
  {
    title: 'Goldmine Parks & Garden',
    location: 'Lugbe, Abuja',
    image: 'assets/images/2.png',
    status: 'available'
  },
  {
    title: 'City View',
    location: 'Kubwa, Abuja',
    image: 'assets/images/3.jpeg',
    status: 'sold'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  },
  {
    title: '3 Bedroom Duplex with BQ',
    location: 'IKOM',
    image: 'assets/images/project-img.jpg',
    status: 'available'
  }
];
searchText = '';
filteredProjects: any[] = [];

  constructor() {}

  ngOnInit() {
    this.filteredProjects = this.projects;
  }

  filterProjects() {
  const term = this.searchText.toLowerCase();
  this.filteredProjects = this.projects.filter(project =>
    project.title.toLowerCase().includes(term) ||
    project.location.toLowerCase().includes(term)
  );
}

}
