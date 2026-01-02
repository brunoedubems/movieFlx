import { Component } from '@angular/core';
import { SignIn } from "../../../components/not-logged/sign-in/sign-in";
import { Header } from '../../../components/not-logged/header/header';

@Component({
  selector: 'app-login',
  imports: [Header, SignIn],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
