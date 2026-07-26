import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CometChat } from '@cometchat-pro/cordova-ionic-chat';
import { MenuController } from '@ionic/angular';
import { ApiService } from '@services/api.service';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent implements OnInit, OnDestroy {
  _users: any = {};
  get users(): any {
    return Object.values(this._users);
  }
  selectedUser: any = null;
  conversations: any = {}; // contains the messages for each user
  messageText = '';
  user: any;
  chatUser: any;
  constructor(
    private mainService: MainService,
    private menu: MenuController,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnDestroy(): void {
    if (!this.listenerId) return;
    CometChat.removeMessageListener(this.listenerId);
  }
  async ngOnInit() {
    this.user = this.mainService.GlobalService.profile;
    console.log('Profile', this.user);
    let users: any = [];
    if (this.user.account.role == 'coach') {
      // fetch coach player
      users = (
        await firstValueFrom(
          this.mainService.ApiService.TrainingService.fetchCoachPlayers(
            this.user
          )
        )
      ).map((e) => e.player);
    } else {
      // fetch player coaches
      users = (
        await firstValueFrom(
          this.mainService.ApiService.TrainingService.fetchPlayerCoaches(
            this.user
          )
        )
      ).map((e) => e.coach);
    }

    try {
      this.chatUser =
        await this.mainService.ApiService.ChatService.loginChatUser();
    } catch (e) {
      console.log('Error logging in user to the chat', e);
    }
    console.log('Chat users', users);

    users.forEach((user: any) => {
      this.conversations[user.accountID] = [];
      this._users[user.accountID] = user;
      this.fetchPreviousMessages(user.accountID + '');
    });
    this.listenForMessages(this.user.account.accountID);

    const userId = this.activatedRoute.snapshot.queryParams['id'];
    if (userId && this._users[userId]) {
      this.selectedUser = this._users[userId];
    }
  }

  get selectedUserChatId(): string {
    return this.selectedUser.accountID + '';
  }
  sendMessage() {
    if (!this.selectedUser || !this.messageText.trim()) return;
    const receiverID = this.selectedUserChatId;
    const receiverType = CometChat.RECEIVER_TYPE.USER;

    const textMessage = new CometChat.TextMessage(
      receiverID,
      this.messageText.trim(),
      receiverType
    );

    CometChat.sendMessage(textMessage)
      .then((message) => {
        console.log('Message sent successfully:', message);
        this.conversations[this.selectedUser.accountID].push(message);
        this.messageText = '';
      })
      .catch((error) => {
        console.log('Message sending failed with error:', error);
      });
  }

  sendMediaMessage(e: Event, type: string) {
    if (!this.selectedUser) return;

    if (type == 'image') {
      type = CometChat.MESSAGE_TYPE.IMAGE;
    } else if (type == 'video') {
      type = CometChat.MESSAGE_TYPE.VIDEO;
    }

    const target = e.target as HTMLInputElement;
    if (!target.files) return;
    const file = target.files[0];

    const receiverID = this.selectedUserChatId;
    const receiverType = CometChat.RECEIVER_TYPE.USER;
    const message = new CometChat.MediaMessage(
      receiverID,
      file,
      type,
      receiverType
    );


    CometChat.sendMediaMessage(message)
      .then((message) => {
        console.log('Media message sent successfully:', message);
        this.conversations[this.selectedUser.accountID].push(message);
      })
      .catch((error) => {
        console.log('Media message sending failed with error:', error);
      })
      .finally(() => {
        target.value = '';
      });
  }

  listenerId = '';
  listenForMessages(userId: string) {
    this.listenerId = 'CHAT_LISTENER_ID' + new Date().getTime() + '' + userId;
    CometChat.addMessageListener(
      this.listenerId,
      new CometChat.MessageListener({
        onTextMessageReceived: (message: any) => {
          console.log('Incoming Message Log', { message });

          this.conversations[message.sender.uid].push(message);
        },
        onMediaMessageReceived: (message: any) => {
          console.log('Incoming Media Message Log', { message });
          this.conversations[message.sender.uid].push(message);
        },
      })
    );
  }

  fetchPreviousMessages(userId: string) {
    const messagesRequest = new CometChat.MessagesRequestBuilder()
      .setUID(userId)
      .setLimit(50)
      .setTypes([
        CometChat.MESSAGE_TYPE.TEXT,
        CometChat.MESSAGE_TYPE.IMAGE,
      ])
      .build();

    messagesRequest
      .fetchPrevious()
      .then((messages) => {
        this.conversations[userId] = messages;
      })
      .catch((error) => {
        console.log('Message fetching failed with error:', error);
      });
  }

  selectUser(user: any) {
    this.selectedUser = user;
    this.menu.close(); // close the menu
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { id: user.accountID },
    });
  }

  initAudioCall() {
    if (!this.selectedUser || this.mainService.ApiService.ChatService.inCall)
      return;
    let receiverID = this.selectedUserChatId;
    this.mainService.ApiService.ChatService.initAudioCall(receiverID);
  }
  initVideoCall() {
    if (!this.selectedUser || this.mainService.ApiService.ChatService.inCall)
      return;
    let receiverID = this.selectedUserChatId;
    this.mainService.ApiService.ChatService.initVideoCall(receiverID);
  }
}
