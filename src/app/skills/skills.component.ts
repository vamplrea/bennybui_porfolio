import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent implements OnInit {
  TechnicalSkills :{ [key: string]: string } = {};
  constructor() { }

  ngOnInit(): void {
    this.TechnicalSkills ={
      'Accounting & Reporting Excellence:t': "GAAP compliance, enterprise-level internal controls, consolidated financial statements, work-in-progress (WIP) analysis, variance reporting, ASC 842 lease accounting, and multi-entity consolidations.",
      'Executive Leadership & Management': "Strategic team direction, cross-department collaboration, KPI-driven performance management, and talent development.",
      'Technology & Systems Expertise': "Advanced Microsoft Excel (pivot tables, complex formulas, modeling), IBM AS400, NetSuite, Sage, Microsoft Dynamics, QuickBooks, Viewpoint Vista ERP, and ERP optimization projects.",
      'Financial Strategy & Specialized Expertise': "Cash flow forecasting, corporate and tax compliance (property, sales, excise, fuel), inventory control, audit coordination, and process improvement initiatives delivering measurable ROI.",
    }
  }
  getSkillKeys() {
    return Object.keys(this.TechnicalSkills);
  }
}
