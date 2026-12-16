import { Component } from '@angular/core';
import { FilterService, GridModule, PageService, PageSettingsModel, SortService } from '@syncfusion/ej2-angular-grids';
import { data } from './data';

@Component({
    imports: [GridModule],
    providers: [PageService,SortService,FilterService],
    standalone: true,
    selector: 'app-root',
    templateUrl: 'app.html'
})

export class App {
    public data: object[] = data;
    public pageSettings?: PageSettingsModel = { pageSize: 6 };
    public filterOptions: Object = { type: 'CheckBox' };
}