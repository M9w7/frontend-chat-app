import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.css'
})
export class AvatarComponent implements OnChanges {
  @Input() UserName: string | null | undefined = "Test";
  @Input() AvatarUrl: string | null | undefined;
  @Input() Size: "small" | "base" | "medium" | "large" = "small";

  public avatarUrl: string | null | undefined;
  public userInitials: string = "";
  public initialBackgroundColor: string = "bg-gray-700";
  public initialsColor: string = "text-gray-500";
  public sizeClass: string = "w-8 h-8"
  public svgSize: string = "w-10 h-10";
  public svgPadding: string = "pt-2";
  public initialSize: string = "text-base";

  public username: string | null = "";

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["Size"] || changes["UserName"]) {
      this.mapSize(this.Size);
    }

    if (changes["UserName"]) {
      this.username = this.UserName || null;
      this.mapInitialsAndAvatar(this.username || "");
    }

    if (changes["AvatarUrl"]) {
      this.avatarUrl = this.AvatarUrl;
    }
  }

  mapInitialsAndAvatar(username: string): void {
    if (username) {
      try {
        username = username.toUpperCase();
        this.userInitials = username.split(" ").slice(0, 2).map((name: string) => name[0]).join("");
      }
      catch {
        username = username.toUpperCase();
        this.userInitials = username[0];
      }
      this.username = username;
      this.mapInitialToColor(this.userInitials);
    }
  }

  mapInitialToColor(initial: string): void {
    const colorMap: { [key: string]: string } = {
      'A-C': 'pink',
      'D-F': 'fuchsia',
      'G-I': 'purple',
      'J-L': 'rose',
      'M-O': 'violet',
      'P-S': 'emerald',
      'T-V': 'cyan',
      'W-Z': 'teal',
    };
  
    const group = Object.keys(colorMap).find(key => initial.toUpperCase() >= key.split('-')[0] && initial.toUpperCase() <= key.split('-')[1]);
    if (group) {
      this.initialBackgroundColor = `bg-${colorMap[group]}-700`;
      this.initialsColor = `text-${colorMap[group]}-50`;
    } else {
      this.initialBackgroundColor = 'bg-sky-700';
      this.initialsColor = 'text-sky-50';
    }
  }

  mapSize(size: string): void {
    const sizes: { [key: string]: string } = {
      'small': 'w-10 h-10',
      'base': 'w-12 h-12',
      'medium': 'w-16 h-16',
      'large': 'w-32 h-32'
    };

    const svgSizes: { [key: string]: string } = {
      'small': 'w-12 h-12',
      'base': 'w-14 h-14',
      'medium': 'w-18 h-18',
      'large': 'w-36 h-36'
    };

    const svgPaddings: { [key: string]: string } = {
      'small': 'pt-4',
      'base': 'pt-4',
      'medium': 'pt-4',
      'large': 'pt-6'
    };

    const initialSizes: { [key: string]: string } = {
      'small': 'text-base',
      'base': 'text-lg',
      'medium': 'text-2xl',
      'large': 'text-6xl'
    };

    this.sizeClass = sizes[size] || 'w-8 h-8';
    this.svgSize = svgSizes[size] || 'w-10 h-10';
    this.svgPadding = svgPaddings[size] || 'pt-2';
    this.initialSize = initialSizes[size] || 'text-base';
  }
}
