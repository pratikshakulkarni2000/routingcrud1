import { Component, Input, OnInit } from '@angular/core';
import { Iposts } from 'src/app/shared/models/posts';

@Component({
  selector: 'app-post-cards',
  templateUrl: './post-cards.component.html',
  styleUrls: ['./post-cards.component.scss']
})
export class PostCardsComponent implements OnInit {

  @Input() postObj !: Iposts

  constructor() { }

  ngOnInit(): void {
  }

}
