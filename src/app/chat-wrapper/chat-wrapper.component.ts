import { Component, HostListener, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-wrapper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chat-wrapper.component.html',
  styleUrls: ['./chat-wrapper.component.css']
})
export class ChatWrapperComponent implements OnInit {
  chatUrl: SafeResourceUrl;
  trackedShipment: { shipmentId: string; locationId: string } | null = null;

  // Full iframe URL (can include query params)
  private readonly webchatUrl =
    'https://bnlwestgunileveraf00601.z16.web.core.windows.net/?userid=R341088&username=o2c_admin';

  // Origin ONLY (no path, no query params)
  private readonly allowedOrigin =
    'https://bnlwestgunileveraf00601.z16.web.core.windows.net';

  constructor(private sanitizer: DomSanitizer) {
    this.chatUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.webchatUrl);
  }

  ngOnInit(): void {}

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // Debug first
    console.log('Angular got message:', { origin: event.origin, data: event.data });

    // Security check (correct)
    if (event.origin !== this.allowedOrigin) {
      return;
    }

    const data = event.data;
    if (data?.type === 'TRACK_SHIPMENT_CLICK' && data?.payload) {
      const shipmentId = data.payload.shipmentId;
      const locationId = data.payload.locationId;

      this.trackedShipment = { shipmentId, locationId };
      this.handleTrackShipment(shipmentId, locationId);
    }
  }

  handleTrackShipment(shipmentId: string, locationId: string): void {
    console.log(`Angular: tracking Shipment ID=${shipmentId}, Location ID=${locationId}`);
    alert(`Event captured! Tracking shipment: ${shipmentId}`);
  }
}