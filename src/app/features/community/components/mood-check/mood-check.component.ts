import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mood-check',
  templateUrl: './mood-check.component.html',
  styleUrls: ['./mood-check.component.css']
})
export class MoodCheckComponent implements OnInit {

  moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😡', label: 'Angry' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '😴', label: 'Tired' }
  ];

  lastMood: string | null = null;
  lastTime: string | null = null;

  ngOnInit(): void {
    const saved = localStorage.getItem('heritage_mood');

    if (saved) {
      const moodData = JSON.parse(saved);
      this.lastMood = moodData.mood;
      this.lastTime = moodData.time;
    }
  }

  setMood(mood: string) {
    const moodData = {
      mood: mood,
      time: new Date().toISOString()
    };

    localStorage.setItem('heritage_mood', JSON.stringify(moodData));
    this.lastMood = moodData.mood;
    this.lastTime = moodData.time;
  }

}
