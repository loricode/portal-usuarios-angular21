import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { VideoDetailModel } from '../../../domain/models/video/video.model';
import { VideoFacade } from '../../facades/video.facade';
import { Navbar } from '../../components/navbar/navbar';

import Hls from 'hls.js';

@Component({
  selector: 'app-course',
  imports: [Navbar],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {

  private router = inject(Router);

  private route = inject(ActivatedRoute);
  
  videoFacede = inject(VideoFacade); 

   @ViewChild('videoView') videoView!: ElementRef<HTMLVideoElement>;

  data = signal<VideoDetailModel>({ items:[], titleCourse:''});
  
  selectedVideoId = signal('');

 itemsPerPage = 13;
 currentPage = 1;

 get totalPages(): number {
  return Math.ceil(this.data().items.length / this.itemsPerPage);
}

get paginatedRegistros() {
  const start = (this.currentPage - 1) * this.itemsPerPage;
  return this.data().items.slice(start, start + this.itemsPerPage);
}

nextPage(): void {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
  }
}

previousPage(): void {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}

  ngOnInit():void {

    const courseId = this.route.snapshot.paramMap.get('id');

    this.videoFacede.listByCourseId(courseId).subscribe(
      {
        next:(response) => {
          this.data.set(response);
        }  
      }
    )
  }

  playVideo(stremUrl:string, itemId:string){

     this.selectedVideoId.set(itemId);

    const video = this.videoView.nativeElement;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(stremUrl);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = stremUrl;
    }

  }

  goBack(){
      this.router.navigate(['']);
  }

}
