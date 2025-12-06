import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { LoginComponent } from './login/login.component';
import { IphoneComponent } from './navigatingcomponents/iphone/iphone.component';
import { AndroidComponent } from './navigatingcomponents/android/android.component';
import { HelpComponent } from './navigatingcomponents/help/help.component';
import { CompanyComponent } from './navigatingcomponents/company/company.component';
import { SigninComponent } from './navigatingcomponents/signin/signin.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { MobilesecurityComponent } from './welcome/mobilesecurity/mobilesecurity.component';
import { SpywareComponent } from './welcome/spyware/spyware.component';
import { HelpcenterComponent } from './welcome/helpcenter/helpcenter.component';
import { SpyingComponent } from './welcome/spying/spying.component';
import { LatestinsightsComponent } from './welcome/latestinsights/latestinsights.component';
import { AndroiduserComponent } from './welcome/androiduser/androiduser.component';


@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    LoginComponent,
    NavbarComponent,
    FooterComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    SigninComponent,
    BannerComponent,
    MobilesecurityComponent,
    SpywareComponent,
    HelpcenterComponent,
    SpyingComponent,
    LatestinsightsComponent,
    AndroiduserComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
