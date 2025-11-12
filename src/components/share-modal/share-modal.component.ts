
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-share-modal',
  template: `
    <div class="fixed inset-0 bg-black bg-opacity-60 z-40 flex items-center justify-center p-4" (click)="closeModal.emit()">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full" (click)="$event.stopPropagation()">
        <div class="border-b border-gray-200 p-5 flex justify-between items-center">
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-share-nodes text-2xl text-sky-500"></i>
            <h2 class="text-2xl font-bold text-gray-800">Share Your List</h2>
          </div>
          <button (click)="closeModal.emit()" class="text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <i class="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div class="p-6">
          <p class="text-gray-600 mb-4">Share this list with friends and family. Premium users get advanced sharing controls.</p>
          
          <div class="flex items-center gap-3">
            <input 
              type="text"
              readonly
              [value]="shareLink"
              class="flex-grow w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg"
            >
            <button
              (click)="copyLink()"
              class="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors">
              <i class="fa-solid fa-copy mr-2"></i> Copy
            </button>
          </div>
          
          @if (isPremium()) {
            <div class="mt-6 border-t pt-6">
              <h3 class="font-bold text-gray-700">Premium Sharing Options</h3>
              <p class="text-sm text-gray-500 mb-4">Invite others to collaborate on this list.</p>
              <div class="flex items-center gap-3">
                <input 
                  type="email"
                  placeholder="Enter email to invite..."
                  class="flex-grow w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                <button class="px-4 py-2 bg-sky-500 text-white font-semibold rounded-lg hover:bg-sky-600 transition-colors">
                  Invite
                </button>
              </div>
              <div class="mt-4">
                <label for="permissions" class="block text-sm font-medium text-gray-700">Permissions:</label>
                <select id="permissions" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md">
                  <option>Can view</option>
                  <option>Can edit</option>
                  <option>Can collaborate</option>
                </select>
              </div>
            </div>
          } @else {
            <div class="mt-6 text-center bg-gray-100 p-4 rounded-lg">
              <p class="font-semibold text-gray-700">Upgrade to Premium</p>
              <p class="text-sm text-gray-500">Unlock collaborative editing, permission controls, and unlimited sharing!</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ShareModalComponent {
  isPremium = input.required<boolean>();
  closeModal = output<void>();
  shareLink = 'https://vistalist.app/share/l1st-t0k3n';

  copyLink() {
    navigator.clipboard.writeText(this.shareLink).then(() => {
      alert('Link copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy link: ', err);
    });
  }
}
