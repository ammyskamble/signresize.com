import type { TestManifest, ExamInfo } from '../../types/mockTest';

// RRB NTPC manifests
import rrbNtpcMock1 from './rrb-ntpc-cbt1-mock-1.json';
import rrbNtpcMaths from './rrb-ntpc-cbt1-maths.json';
import rrbNtpcReasoning from './rrb-ntpc-cbt1-reasoning.json';
import rrbNtpcGa from './rrb-ntpc-cbt1-ga.json';

// SSC CGL manifests
import sscCglMock1 from './ssc-cgl-tier1-mock-1.json';
import sscCglQuant from './ssc-cgl-tier1-quant.json';
import sscCglReasoning from './ssc-cgl-tier1-reasoning.json';
import sscCglEnglish from './ssc-cgl-tier1-english.json';
import sscCglGa from './ssc-cgl-tier1-ga.json';

// SSC GD manifests
import sscGdMock1 from './ssc-gd-cbt-mock-1.json';
import sscGdMaths from './ssc-gd-maths.json';
import sscGdReasoning from './ssc-gd-reasoning.json';
import sscGdGk from './ssc-gd-gk.json';

// RRB Group D manifests
import rrbGroupDMock1 from './rrb-group-d-cbt-mock-1.json';
import rrbGroupDScience from './rrb-group-d-science.json';
import rrbGroupDMaths from './rrb-group-d-maths.json';
import rrbGroupDReasoning from './rrb-group-d-reasoning.json';

// MPSC Combined Prelims (Group B & C) manifests
import mpscCombinedMock1 from './mpsc-combined-prelims-mock-1.json';
import mpscCombinedMock2 from './mpsc-combined-prelims-mock-2.json';
import mpscCombinedPyqMock from './mpsc-combined-pyq-pattern-mock.json';
import mpscCombinedPolityHistory from './mpsc-combined-polity-history-sectional.json';
import mpscCombinedGeography from './mpsc-combined-geography-sectional.json';
import mpscCombinedEconomy from './mpsc-combined-economy-sectional.json';
import mpscCombinedScience from './mpsc-combined-science-sectional.json';
import mpscCombinedCurrentAffairs from './mpsc-combined-current-affairs-sectional.json';

// MPSC Rajyaseva Prelims (State Services GS Paper 1 & CSAT Paper 2) manifests
import mpscRajyasevaGs1Mock1 from './mpsc-rajyaseva-gs1-mock-1.json';
import mpscRajyasevaGs1Mock2 from './mpsc-rajyaseva-gs1-mock-2.json';
import mpscRajyasevaPyqMock from './mpsc-rajyaseva-pyq-pattern-mock.json';
import mpscRajyasevaCsatMock1 from './mpsc-rajyaseva-csat-mock-1.json';
import mpscRajyasevaEnvironment from './mpsc-rajyaseva-environment-sectional.json';
import mpscRajyasevaMaharashtraGs from './mpsc-rajyaseva-maharashtra-gs-sectional.json';
import mpscRajyasevaHistory from './mpsc-rajyaseva-history-sectional.json';
import mpscRajyasevaGeography from './mpsc-rajyaseva-geography-sectional.json';
import mpscRajyasevaPolity from './mpsc-rajyaseva-polity-sectional.json';
import mpscRajyasevaEconomy from './mpsc-rajyaseva-economy-sectional.json';
import mpscRajyasevaScience from './mpsc-rajyaseva-science-sectional.json';
import mpscRajyasevaCurrentAffairs from './mpsc-rajyaseva-current-affairs-sectional.json';
import mpscRajyasevaDailyCa from './mpsc-rajyaseva-daily-ca-quiz.json';
import mpscRajyasevaCsatComp from './mpsc-rajyaseva-csat-comprehension-sectional.json';
import mpscRajyasevaCsatApt from './mpsc-rajyaseva-csat-aptitude-sectional.json';

// UPSC Defence (NDA I & CDS I) manifests
import upscNdaCdsGkMock1 from './upsc-nda-cds-gk-mock-1.json';

// IBPS / SBI Clerk Prelims manifests
import ibpsSbiClerkMock1 from './ibps-sbi-clerk-prelims-mock-1.json';

// IBPS RRB PO (Officer Scale-I) manifests
import ibpsRrbPoMainsMock1 from './ibps-rrb-po-mains-mock-1.json';
import ibpsRrbPoPrelimsMock1 from './ibps-rrb-po-prelims-mock-1.json';

// UPSC Civil Services Prelims manifests
import upscGs1Mock1 from './upsc-prelims-gs1-mock-1.json';
import upscGs1Mock2 from './upsc-prelims-gs1-mock-2.json';
import upscPyqPatternMock from './upsc-prelims-pyq-pattern-mock.json';
import upscPolitySectional from './upsc-prelims-polity-sectional.json';
import upscEconomySectional from './upsc-prelims-economy-sectional.json';
import upscEnvironmentSectional from './upsc-prelims-environment-sectional.json';
import upscHistorySectional from './upsc-prelims-history-sectional.json';
import upscGeographySectional from './upsc-prelims-geography-sectional.json';
import upscScienceSectional from './upsc-prelims-science-sectional.json';
import upscCurrentAffairsSectional from './upsc-prelims-current-affairs-sectional.json';
import upscCsatFullMock1 from './upsc-prelims-csat-full-mock-1.json';
import upscCsatMock1 from './upsc-prelims-csat-mock-1.json';

// UPTET 2026 manifests
import uptetPaper1Mock1 from './uptet-2026-paper1-mock-1.json';

// UP Police Constable 2026–27 manifests
import upPoliceConstableMock1 from './up-police-constable-mock-1.json';
import upPoliceConstableMock2 from './up-police-constable-mock-2.json';
import upPoliceConstableGk from './up-police-constable-gk-sectional.json';
import upPoliceConstableHindi from './up-police-constable-hindi-sectional.json';
import upPoliceConstableMaths from './up-police-constable-maths-sectional.json';
import upPoliceConstableReasoning from './up-police-constable-reasoning-sectional.json';

export const allMockTests: Record<string, TestManifest> = {
  'cbt-1-mock-test-1': rrbNtpcMock1 as unknown as TestManifest,
  'cbt-1-maths-sectional-test': rrbNtpcMaths as unknown as TestManifest,
  'cbt-1-reasoning-sectional-test': rrbNtpcReasoning as unknown as TestManifest,
  'cbt-1-ga-sectional-test': rrbNtpcGa as unknown as TestManifest,
  'ssc-cgl-tier-1-mock-test-1': sscCglMock1 as unknown as TestManifest,
  'ssc-cgl-tier-1-quant-sectional-test': sscCglQuant as unknown as TestManifest,
  'ssc-cgl-tier-1-reasoning-sectional-test': sscCglReasoning as unknown as TestManifest,
  'ssc-cgl-tier-1-english-sectional-test': sscCglEnglish as unknown as TestManifest,
  'ssc-cgl-tier-1-ga-sectional-test': sscCglGa as unknown as TestManifest,
  'ssc-gd-cbt-mock-test-1': sscGdMock1 as unknown as TestManifest,
  'ssc-gd-cbt-maths-sectional-test': sscGdMaths as unknown as TestManifest,
  'ssc-gd-cbt-reasoning-sectional-test': sscGdReasoning as unknown as TestManifest,
  'ssc-gd-cbt-gk-sectional-test': sscGdGk as unknown as TestManifest,
  'rrb-group-d-cbt-mock-test-1': rrbGroupDMock1 as unknown as TestManifest,
  'rrb-group-d-cbt-science-sectional-test': rrbGroupDScience as unknown as TestManifest,
  'rrb-group-d-cbt-maths-sectional-test': rrbGroupDMaths as unknown as TestManifest,
  'rrb-group-d-cbt-reasoning-sectional-test': rrbGroupDReasoning as unknown as TestManifest,
  'mpsc-combined-prelims-mock-test-1': mpscCombinedMock1 as unknown as TestManifest,
  'mpsc-combined-prelims-mock-test-2': mpscCombinedMock2 as unknown as TestManifest,
  'mpsc-combined-pyq-pattern-mock-test': mpscCombinedPyqMock as unknown as TestManifest,
  'mpsc-combined-polity-history-sectional-test': mpscCombinedPolityHistory as unknown as TestManifest,
  'mpsc-combined-geography-sectional-test': mpscCombinedGeography as unknown as TestManifest,
  'mpsc-combined-economy-sectional-test': mpscCombinedEconomy as unknown as TestManifest,
  'mpsc-combined-science-sectional-test': mpscCombinedScience as unknown as TestManifest,
  'mpsc-combined-current-affairs-sectional-test': mpscCombinedCurrentAffairs as unknown as TestManifest,
  'mpsc-rajyaseva-gs1-mock-test-1': mpscRajyasevaGs1Mock1 as unknown as TestManifest,
  'mpsc-rajyaseva-gs1-mock-test-2': mpscRajyasevaGs1Mock2 as unknown as TestManifest,
  'mpsc-rajyaseva-pyq-pattern-mock': mpscRajyasevaPyqMock as unknown as TestManifest,
  'mpsc-rajyaseva-csat-mock-1': mpscRajyasevaCsatMock1 as unknown as TestManifest,
  'mpsc-rajyaseva-environment-sectional-test': mpscRajyasevaEnvironment as unknown as TestManifest,
  'mpsc-rajyaseva-maharashtra-gs-sectional-test': mpscRajyasevaMaharashtraGs as unknown as TestManifest,
  'mpsc-rajyaseva-history-sectional-test': mpscRajyasevaHistory as unknown as TestManifest,
  'mpsc-rajyaseva-geography-sectional-test': mpscRajyasevaGeography as unknown as TestManifest,
  'mpsc-rajyaseva-polity-sectional-test': mpscRajyasevaPolity as unknown as TestManifest,
  'mpsc-rajyaseva-economy-sectional-test': mpscRajyasevaEconomy as unknown as TestManifest,
  'mpsc-rajyaseva-science-sectional-test': mpscRajyasevaScience as unknown as TestManifest,
  'mpsc-rajyaseva-current-affairs-sectional-test': mpscRajyasevaCurrentAffairs as unknown as TestManifest,
  'mpsc-rajyaseva-daily-ca-quiz': mpscRajyasevaDailyCa as unknown as TestManifest,
  'mpsc-rajyaseva-csat-comprehension-sectional-test': mpscRajyasevaCsatComp as unknown as TestManifest,
  'mpsc-rajyaseva-csat-aptitude-sectional-test': mpscRajyasevaCsatApt as unknown as TestManifest,
  'upsc-nda-cds-gat-gs-mock-test-1': upscNdaCdsGkMock1 as unknown as TestManifest,
  'upsc-prelims-gs1-mock-test-1': upscGs1Mock1 as unknown as TestManifest,
  'upsc-prelims-gs1-mock-test-2': upscGs1Mock2 as unknown as TestManifest,
  'upsc-prelims-pyq-pattern-mock-test': upscPyqPatternMock as unknown as TestManifest,
  'upsc-prelims-polity-sectional-test': upscPolitySectional as unknown as TestManifest,
  'upsc-prelims-economy-sectional-test': upscEconomySectional as unknown as TestManifest,
  'upsc-prelims-environment-sectional-test': upscEnvironmentSectional as unknown as TestManifest,
  'upsc-prelims-history-sectional-test': upscHistorySectional as unknown as TestManifest,
  'upsc-prelims-geography-sectional-test': upscGeographySectional as unknown as TestManifest,
  'upsc-prelims-science-sectional-test': upscScienceSectional as unknown as TestManifest,
  'upsc-prelims-current-affairs-sectional-test': upscCurrentAffairsSectional as unknown as TestManifest,
  'upsc-prelims-csat-full-mock-1': upscCsatFullMock1 as unknown as TestManifest,
  'upsc-prelims-csat-paper-2-mock-test-1': upscCsatMock1 as unknown as TestManifest,
  'uptet-2026-paper-1-mock-test-1': uptetPaper1Mock1 as unknown as TestManifest,
  'up-police-constable-mock-1': upPoliceConstableMock1 as unknown as TestManifest,
  'up-police-constable-mock-2': upPoliceConstableMock2 as unknown as TestManifest,
  'up-police-constable-gk-sectional': upPoliceConstableGk as unknown as TestManifest,
  'up-police-constable-hindi-sectional': upPoliceConstableHindi as unknown as TestManifest,
  'up-police-constable-maths-sectional': upPoliceConstableMaths as unknown as TestManifest,
  'up-police-constable-reasoning-sectional': upPoliceConstableReasoning as unknown as TestManifest,
  'ibps-sbi-clerk-prelims-mock-test-1': ibpsSbiClerkMock1 as unknown as TestManifest,
  'ibps-rrb-po-mains-mock-test-1': ibpsRrbPoMainsMock1 as unknown as TestManifest,
  'ibps-rrb-po-prelims-mock-test-1': ibpsRrbPoPrelimsMock1 as unknown as TestManifest,
};

export const testsByExam: Record<string, TestManifest[]> = {
  'rrb-ntpc': [
    rrbNtpcMock1 as unknown as TestManifest,
    rrbNtpcMaths as unknown as TestManifest,
    rrbNtpcReasoning as unknown as TestManifest,
    rrbNtpcGa as unknown as TestManifest,
  ],
  'ssc-cgl': [
    sscCglMock1 as unknown as TestManifest,
    sscCglQuant as unknown as TestManifest,
    sscCglReasoning as unknown as TestManifest,
    sscCglEnglish as unknown as TestManifest,
    sscCglGa as unknown as TestManifest,
  ],
  'ssc-gd': [
    sscGdMock1 as unknown as TestManifest,
    sscGdMaths as unknown as TestManifest,
    sscGdReasoning as unknown as TestManifest,
    sscGdGk as unknown as TestManifest,
  ],
  'rrb-group-d': [
    rrbGroupDMock1 as unknown as TestManifest,
    rrbGroupDScience as unknown as TestManifest,
    rrbGroupDMaths as unknown as TestManifest,
    rrbGroupDReasoning as unknown as TestManifest,
  ],
  'mpsc-combined': [
    mpscCombinedMock1 as unknown as TestManifest,
    mpscCombinedMock2 as unknown as TestManifest,
    mpscCombinedPyqMock as unknown as TestManifest,
    mpscCombinedPolityHistory as unknown as TestManifest,
    mpscCombinedGeography as unknown as TestManifest,
    mpscCombinedEconomy as unknown as TestManifest,
    mpscCombinedScience as unknown as TestManifest,
    mpscCombinedCurrentAffairs as unknown as TestManifest,
  ],
  'mpsc-rajyaseva': [
    mpscRajyasevaGs1Mock1 as unknown as TestManifest,
    mpscRajyasevaGs1Mock2 as unknown as TestManifest,
    mpscRajyasevaPyqMock as unknown as TestManifest,
    mpscRajyasevaCsatMock1 as unknown as TestManifest,
    mpscRajyasevaEnvironment as unknown as TestManifest,
    mpscRajyasevaMaharashtraGs as unknown as TestManifest,
    mpscRajyasevaHistory as unknown as TestManifest,
    mpscRajyasevaGeography as unknown as TestManifest,
    mpscRajyasevaPolity as unknown as TestManifest,
    mpscRajyasevaEconomy as unknown as TestManifest,
    mpscRajyasevaScience as unknown as TestManifest,
    mpscRajyasevaCurrentAffairs as unknown as TestManifest,
    mpscRajyasevaDailyCa as unknown as TestManifest,
    mpscRajyasevaCsatComp as unknown as TestManifest,
    mpscRajyasevaCsatApt as unknown as TestManifest,
  ],
  'upsc-nda-cds': [
    upscNdaCdsGkMock1 as unknown as TestManifest,
  ],
  'upsc-prelims': [
    upscGs1Mock1 as unknown as TestManifest,
    upscGs1Mock2 as unknown as TestManifest,
    upscPyqPatternMock as unknown as TestManifest,
    upscPolitySectional as unknown as TestManifest,
    upscEconomySectional as unknown as TestManifest,
    upscEnvironmentSectional as unknown as TestManifest,
    upscHistorySectional as unknown as TestManifest,
    upscGeographySectional as unknown as TestManifest,
    upscScienceSectional as unknown as TestManifest,
    upscCurrentAffairsSectional as unknown as TestManifest,
    upscCsatFullMock1 as unknown as TestManifest,
    upscCsatMock1 as unknown as TestManifest,
  ],
  'uptet-2026': [
    uptetPaper1Mock1 as unknown as TestManifest,
  ],
  'up-police-constable': [
    upPoliceConstableMock1 as unknown as TestManifest,
    upPoliceConstableMock2 as unknown as TestManifest,
    upPoliceConstableGk as unknown as TestManifest,
    upPoliceConstableHindi as unknown as TestManifest,
    upPoliceConstableMaths as unknown as TestManifest,
    upPoliceConstableReasoning as unknown as TestManifest,
  ],
  'ibps-sbi-clerk': [
    ibpsSbiClerkMock1 as unknown as TestManifest,
  ],
  'ibps-rrb-po': [
    ibpsRrbPoMainsMock1 as unknown as TestManifest,
    ibpsRrbPoPrelimsMock1 as unknown as TestManifest,
  ],
};

export const examsMetadata: Record<string, ExamInfo> = {
  'rrb-ntpc': {
    id: 'rrb-ntpc',
    slug: 'rrb-ntpc',
    name: {
      en: 'RRB NTPC CBT-1 (Graduate & 12th)',
      hi: 'आरआरबी एनटीपीसी सीबीटी-1 (स्नातक एवं 12वीं स्तर)',
    },
    authority: 'Railway Recruitment Boards (RRB)',
    officialNotice: 'CEN No. 06/2025 & CEN 05/2024',
    badge: 'Railway Exams',
    description: {
      en: 'Official 100 questions, 90 minutes exam pattern with verified -1/3 negative marking across Mathematics, Reasoning, and General Awareness.',
      hi: 'गणित, तर्कशक्ति और सामान्य जागरूकता पर आधारित 100 प्रश्नों, 90 मिनट और -1/3 नकारात्मक अंकन का आधिकारिक परीक्षा प्रारूप।',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 100,
      durationMin: 90,
      negativeMarkingText: '-0.33 (1/3 mark)',
      marksPerCorrect: 1,
      negativeMark: 0.3333333333333333,
    },
    patternTable: [
      {
        sectionName: { en: 'General Awareness (GA)', hi: 'सामान्य जागरूकता' },
        questions: 40,
        marks: 40,
        negativeMarkText: '-0.33 (1/3 mark)',
        timeText: '90 Minutes (Composite)',
      },
      {
        sectionName: { en: 'Mathematics', hi: 'गणित' },
        questions: 30,
        marks: 30,
        negativeMarkText: '-0.33 (1/3 mark)',
      },
      {
        sectionName: { en: 'General Intelligence & Reasoning', hi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति' },
        questions: 30,
        marks: 30,
        negativeMarkText: '-0.33 (1/3 mark)',
      },
    ],
    categoryCutoffs: {
      UR: 74,
      OBC: 68,
      EWS: 63,
      SC: 58,
      ST: 52,
    },
    documentToolUrl: '/rrb-ntpc-signature-resize/',
    documentToolLabel: 'Resize RRB NTPC Signature (30–49 KB)',
  },
  'ssc-cgl': {
    id: 'ssc-cgl',
    slug: 'ssc-cgl',
    name: {
      en: 'SSC CGL Tier-1 (Combined Graduate Level)',
      hi: 'एसएससी सीजीएल टियर-1 (संयुक्त स्नातक स्तर)',
    },
    authority: 'Staff Selection Commission (SSC)',
    officialNotice: 'SSC CGL Examination Notice',
    badge: 'SSC Premier',
    description: {
      en: 'Tier-1 preliminary exam with 100 questions, 60 minutes, and 200 marks (+2 for correct, -0.50 negative marking). 4 core sections: Reasoning, GA, Quant, and English.',
      hi: 'टियर-1 परीक्षा: 100 प्रश्न, 60 मिनट, 200 कुल अंक (+2 सही उत्तर पर, -0.50 नकारात्मक अंकन)। 4 खंड: तर्कशक्ति, सामान्य जागरूकता, गणित और अंग्रेजी।',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 200,
      durationMin: 60,
      negativeMarkingText: '-0.50 (1/4th penalty)',
      marksPerCorrect: 2,
      negativeMark: 0.50,
    },
    patternTable: [
      {
        sectionName: { en: 'General Intelligence & Reasoning', hi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति' },
        questions: 25,
        marks: 50,
        negativeMarkText: '-0.50',
        timeText: '60 Minutes (Composite)',
      },
      {
        sectionName: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
        questions: 25,
        marks: 50,
        negativeMarkText: '-0.50',
      },
      {
        sectionName: { en: 'Quantitative Aptitude', hi: 'मात्रात्मक अभिरुचि (गणित)' },
        questions: 25,
        marks: 50,
        negativeMarkText: '-0.50',
      },
      {
        sectionName: { en: 'English Comprehension', hi: 'अंग्रेजी समझ' },
        questions: 25,
        marks: 50,
        negativeMarkText: '-0.50',
      },
    ],
    categoryCutoffs: {
      UR: 150,
      OBC: 145,
      EWS: 140,
      SC: 126,
      ST: 118,
    },
    documentToolUrl: '/ssc-cgl-photo-signature-resize/',
    documentToolLabel: 'Resize SSC CGL Photo & Signature',
  },
  'ssc-gd': {
    id: 'ssc-gd',
    slug: 'ssc-gd',
    name: {
      en: 'SSC GD Constable (CAPFs, SSF, Rifleman)',
      hi: 'एसएससी जीडी कांस्टेबल (केंद्रीय सशस्त्र पुलिस बल)',
    },
    authority: 'Staff Selection Commission (SSC)',
    officialNotice: 'SSC Constable (GD) Notification',
    badge: 'Defense / Police',
    description: {
      en: 'Official 80 questions, 60 minutes, 160 marks CBT pattern with official revised -0.25 negative marking. Covers Reasoning, GK, Maths, and Hindi/English.',
      hi: 'आधिकारिक 80 प्रश्न, 60 मिनट, 160 अंक का सीबीटी प्रारूप (-0.25 संशोधित नकारात्मक अंकन)। तर्कशक्ति, सामान्य ज्ञान, प्रारंभिक गणित और भाषा शामिल।',
    },
    patternSummary: {
      totalQuestions: 80,
      totalMarks: 160,
      durationMin: 60,
      negativeMarkingText: '-0.25 (1/8th penalty)',
      marksPerCorrect: 2,
      negativeMark: 0.25,
    },
    patternTable: [
      {
        sectionName: { en: 'Part-A: Reasoning', hi: 'भाग-क: सामान्य बुद्धिमत्ता एवं तर्कशक्ति' },
        questions: 20,
        marks: 40,
        negativeMarkText: '-0.25',
        timeText: '60 Minutes (Composite)',
      },
      {
        sectionName: { en: 'Part-B: General Knowledge & GA', hi: 'भाग-ख: सामान्य ज्ञान एवं जागरूकता' },
        questions: 20,
        marks: 40,
        negativeMarkText: '-0.25',
      },
      {
        sectionName: { en: 'Part-C: Elementary Mathematics', hi: 'भाग-ग: प्रारंभिक गणित' },
        questions: 20,
        marks: 40,
        negativeMarkText: '-0.25',
      },
      {
        sectionName: { en: 'Part-D: English / Hindi', hi: 'भाग-घ: अंग्रेजी / हिन्दी' },
        questions: 20,
        marks: 40,
        negativeMarkText: '-0.25',
      },
    ],
    categoryCutoffs: {
      UR: 135,
      OBC: 132,
      EWS: 128,
      SC: 120,
      ST: 112,
    },
    documentToolUrl: '/ssc-gd-photo-signature-resize/',
    documentToolLabel: 'Resize SSC GD Photo & Signature',
  },
  'rrb-group-d': {
    id: 'rrb-group-d',
    slug: 'rrb-group-d',
    name: {
      en: 'RRB Group D (RRC Level-1 Post)',
      hi: 'आरआरबी ग्रुप डी (आरआरसी लेवल-1 भर्ती)',
    },
    authority: 'Railway Recruitment Cells (RRC / RRB)',
    officialNotice: 'CEN RRC Level-1 Recruitment',
    badge: 'Railway Control Board',
    description: {
      en: 'Complete 100 questions, 90 minutes CBT examination with verified -1/3 negative marking. 4 sections: General Science (25), Maths (25), Reasoning (30), and General Awareness (20).',
      hi: '100 प्रश्न, 90 मिनट और -1/3 नकारात्मक अंकन की संपूर्ण सीबीटी परीक्षा। सामान्य विज्ञान (25), गणित (25), तर्कशक्ति (30) और समसामयिकी (20)।',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 100,
      durationMin: 90,
      negativeMarkingText: '-0.33 (1/3 mark)',
      marksPerCorrect: 1,
      negativeMark: 0.3333333333333333,
    },
    patternTable: [
      {
        sectionName: { en: 'General Science', hi: 'सामान्य विज्ञान (10वीं स्तर)' },
        questions: 25,
        marks: 25,
        negativeMarkText: '-0.33 (1/3 mark)',
        timeText: '90 Minutes (Composite)',
      },
      {
        sectionName: { en: 'Mathematics', hi: 'गणित' },
        questions: 25,
        marks: 25,
        negativeMarkText: '-0.33 (1/3 mark)',
      },
      {
        sectionName: { en: 'General Intelligence & Reasoning', hi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति' },
        questions: 30,
        marks: 30,
        negativeMarkText: '-0.33 (1/3 mark)',
      },
      {
        sectionName: { en: 'General Awareness on Current Affairs', hi: 'सामान्य जागरूकता एवं समसामयिकी' },
        questions: 20,
        marks: 20,
        negativeMarkText: '-0.33 (1/3 mark)',
      },
    ],
    categoryCutoffs: {
      UR: 68,
      OBC: 63,
      EWS: 58,
      SC: 54,
      ST: 49,
    },
    documentToolUrl: '/rrb-ntpc-signature-resize/',
    documentToolLabel: 'Resize Railway Signature & Photo',
  },
  'mpsc-combined': {
    id: 'mpsc-combined',
    slug: 'mpsc-combined',
    name: {
      en: 'MPSC Combined Prelims (Group B & Group C)',
      mr: 'एमपीएससी संयुक्त पूर्व परीक्षा (गट ब व गट क)',
    },
    authority: 'Maharashtra Public Service Commission (MPSC)',
    officialNotice: 'MPSC Group B & Group C Combined Preliminary Examination',
    badge: 'Maharashtra PSC',
    description: {
      en: 'One General Ability Test paper for PSI, STI, ASO, Clerk-Typist, Tax Assistant and other Group B & C posts: 100 questions, 100 marks, 60 minutes, −1/4 of marks for each wrong answer. Papers in Marathi and English.',
      mr: 'PSI, STI, ASO, लिपिक-टंकलेखक, कर सहायक इत्यादी गट ब व क पदांसाठी एकच सामान्य क्षमता चाचणी: १०० प्रश्न, १०० गुण, ६० मिनिटे, प्रत्येक चुकीच्या उत्तरास १/४ गुण वजा. प्रश्नपत्रिका मराठी व इंग्रजीत.',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 100,
      durationMin: 60,
      negativeMarkingText: '-0.25 (1/4 of marks)',
      marksPerCorrect: 1,
      negativeMark: 0.25,
    },
    patternTable: [
      { sectionName: { en: 'History', mr: 'इतिहास' }, questions: 15, marks: 15, negativeMarkText: '-0.25', timeText: '60 Minutes (Composite)' },
      { sectionName: { en: 'Geography', mr: 'भूगोल' }, questions: 15, marks: 15, negativeMarkText: '-0.25' },
      { sectionName: { en: 'Polity', mr: 'राज्यव्यवस्था' }, questions: 15, marks: 15, negativeMarkText: '-0.25' },
      { sectionName: { en: 'Economy', mr: 'अर्थव्यवस्था' }, questions: 15, marks: 15, negativeMarkText: '-0.25' },
      { sectionName: { en: 'General Science', mr: 'सामान्य विज्ञान' }, questions: 15, marks: 15, negativeMarkText: '-0.25' },
      { sectionName: { en: 'Current Affairs', mr: 'चालू घडामोडी' }, questions: 15, marks: 15, negativeMarkText: '-0.25' },
      { sectionName: { en: 'Arithmetic & Reasoning', mr: 'अंकगणित व बुद्धिमत्ता' }, questions: 10, marks: 10, negativeMarkText: '-0.25' },
    ],
    // Legacy 5-category shape kept for type compatibility; the MPSC list below is what the pages show.
    categoryCutoffs: {
      UR: 51.25,
      OBC: 51.25,
      EWS: 45,
      SC: 47.75,
      ST: 45.25,
    },
    categories: (mpscCombinedMock1 as unknown as TestManifest).categories,
    languages: ['mr', 'en'],
    documentToolUrl: '/mpsc-signature-resize/',
    documentToolLabel: 'Resize MPSC Photo & Signature',
  },
  'mpsc-rajyaseva': {
    id: 'mpsc-rajyaseva',
    slug: 'mpsc-rajyaseva',
    name: {
      en: 'MPSC Rajyaseva Prelims Paper 1 (State Services GS)',
      mr: 'एमपीएससी राज्यसेवा पूर्व परीक्षा (सामान्य अध्ययन पेपर १)',
    },
    authority: 'Maharashtra Public Service Commission (MPSC)',
    officialNotice: 'Maharashtra Gazetted Civil Services Prelims · 2027 Advt. Expected Late Dec 2026',
    badge: 'MPSC State Services',
    description: {
      en: 'General Studies Paper I (100 questions, 200 marks, 120 minutes, +2 / −0.50 per wrong answer) in Marathi & English. Merit paper for Mains shortlisting; CSAT Paper II (80 Qs, 200 marks, 33% qualifying) is separate.',
      mr: 'राज्यसेवा पूर्व सामान्य अध्ययन पेपर १ (१०० प्रश्न, २०० गुण, १२० मिनिटे, बरोबर +२, चुकीस −०.५०). मुख्य परीक्षा निवडीसाठी पेपर १ चे गुण ग्राह्य धरले जातात (CSAT पेपर २ केवळ ३३% पात्रता).',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 200,
      durationMin: 120,
      negativeMarkingText: '-0.50 (1/4 of 2 marks)',
      marksPerCorrect: 2,
      negativeMark: 0.5,
    },
    patternTable: [
      { sectionName: { en: 'History of India & Maharashtra', mr: 'भारत व महाराष्ट्राचा इतिहास' }, questions: 15, marks: 30, negativeMarkText: '-0.50', timeText: '120 Minutes (Composite)' },
      { sectionName: { en: 'Geography (MH, India & World)', mr: 'भूगोल (महाराष्ट्र, भारत व जग)' }, questions: 15, marks: 30, negativeMarkText: '-0.50' },
      { sectionName: { en: 'Indian Polity & Governance', mr: 'भारतीय राज्यव्यवस्था व प्रशासन' }, questions: 15, marks: 30, negativeMarkText: '-0.50' },
      { sectionName: { en: 'Economic & Social Development', mr: 'आर्थिक व सामाजिक विकास' }, questions: 15, marks: 30, negativeMarkText: '-0.50' },
      { sectionName: { en: 'Environment, Biodiversity & Climate', mr: 'पर्यावरण, जैवविविधता व हवामान बदल' }, questions: 10, marks: 20, negativeMarkText: '-0.50' },
      { sectionName: { en: 'General Science & Technology', mr: 'सामान्य विज्ञान व तंत्रज्ञान' }, questions: 15, marks: 30, negativeMarkText: '-0.50' },
      { sectionName: { en: 'Current Events (State, National, Intl)', mr: 'चालू घडामोडी' }, questions: 15, marks: 30, negativeMarkText: '-0.50' },
    ],
    categoryCutoffs: {
      UR: 98,
      OBC: 98,
      EWS: 85.5,
      SC: 94,
      ST: 86.5,
    },
    categories: (mpscRajyasevaGs1Mock1 as unknown as TestManifest).categories,
    languages: ['mr', 'en'],
    documentToolUrl: '/mpsc-signature-resize/',
    documentToolLabel: 'Resize MPSC Photo & Signature',
  },
  'upsc-prelims': {
    id: 'upsc-prelims',
    slug: 'upsc-prelims',
    name: {
      en: 'UPSC Civil Services Prelims (IAS / IPS / IFS)',
      hi: 'यूपीएससी सिविल सेवा प्रारंभिक परीक्षा (IAS / IPS / IFS)',
    },
    authority: 'Union Public Service Commission (UPSC)',
    officialNotice: 'CSE 2027 Prelims: Sunday, 23 May 2027 (Notification 13 Jan 2027)',
    badge: 'UPSC CSE',
    description: {
      en: 'Two objective papers on the same day. GS Paper I (100 questions, 200 marks, 2 hours) decides selection for Mains; CSAT Paper II (80 questions, 200 marks, 2 hours) is qualifying at 33%. Each wrong answer costs one-third of the question’s marks.',
      hi: 'एक ही दिन दो वस्तुनिष्ठ प्रश्नपत्र। सामान्य अध्ययन प्रश्नपत्र-I (100 प्रश्न, 200 अंक, 2 घंटे) से मुख्य परीक्षा के लिए चयन होता है; CSAT प्रश्नपत्र-II (80 प्रश्न, 200 अंक, 2 घंटे) 33% के साथ केवल क्वालीफ़ाइंग है। प्रत्येक गलत उत्तर पर प्रश्न के अंकों का एक-तिहाई कटता है।',
    },
    patternSummary: {
      totalQuestions: 100,
      totalMarks: 200,
      durationMin: 120,
      negativeMarkingText: '-0.67 (1/3 of 2 marks)',
      marksPerCorrect: 2,
      negativeMark: 2 / 3,
    },
    patternTable: [
      { sectionName: { en: 'History & Culture', hi: 'इतिहास एवं संस्कृति' }, questions: 15, marks: 30, negativeMarkText: '-0.67', timeText: '120 Minutes (Composite)' },
      { sectionName: { en: 'Geography', hi: 'भूगोल' }, questions: 15, marks: 30, negativeMarkText: '-0.67' },
      { sectionName: { en: 'Polity & Governance', hi: 'राजव्यवस्था एवं शासन' }, questions: 15, marks: 30, negativeMarkText: '-0.67' },
      { sectionName: { en: 'Economy', hi: 'अर्थव्यवस्था' }, questions: 15, marks: 30, negativeMarkText: '-0.67' },
      { sectionName: { en: 'Environment & Ecology', hi: 'पर्यावरण एवं पारिस्थितिकी' }, questions: 15, marks: 30, negativeMarkText: '-0.67' },
      { sectionName: { en: 'Science & Technology', hi: 'विज्ञान एवं प्रौद्योगिकी' }, questions: 10, marks: 20, negativeMarkText: '-0.67' },
      { sectionName: { en: 'Current Affairs & IR', hi: 'समसामयिकी एवं अंतरराष्ट्रीय संबंध' }, questions: 15, marks: 30, negativeMarkText: '-0.67' },
    ],
    categoryCutoffs: {
      UR: 92.66,
      OBC: 92.0,
      EWS: 89.34,
      SC: 84.0,
      ST: 82.66,
    },
    categories: (upscGs1Mock1 as unknown as TestManifest).categories,
    languages: ['en', 'hi'],
    documentToolUrl: '/upsc-photo-resize/',
    documentToolLabel: 'Resize UPSC Photo & Signature',
  },
  'uptet-2026': {
    id: 'uptet-2026',
    slug: 'uptet-2026',
    name: {
      en: 'UPTET 2026 Paper I (UPESSC Advt. 10/2026)',
      hi: 'यूपीटीईटी 2026 पेपर-I (UPESSC विज्ञापन 10/2026)',
    },
    authority: 'Uttar Pradesh Education Service Selection Commission (UPESSC)',
    officialNotice: 'Advt. No. 10/2026 · Exam 26–27 Feb 2027',
    badge: 'Teaching TET',
    description: {
      en: 'Practice UPTET 2026 Paper I (Classes 1–5) questions covering Child Development & Pedagogy, Mathematics, EVS, and Hindi/English with zero negative marking and 60% General / 55% reserved qualifying target.',
      hi: 'UPTET 2026 पेपर-I (कक्षा 1–5) के लिए बाल विकास, गणित, पर्यावरण अध्ययन और भाषा का अभ्यास करें — कोई नकारात्मक अंकन नहीं, सामान्य के लिए 60% व आरक्षित वर्ग के लिए 55% पात्रता लक्ष्य।',
    },
    patternSummary: {
      totalQuestions: 30,
      totalMarks: 30,
      durationMin: 30,
      negativeMarkingText: 'None (0 negative marking)',
      marksPerCorrect: 1,
      negativeMark: 0,
    },
    patternTable: [
      { sectionName: { en: 'Child Development & Pedagogy', hi: 'बाल विकास एवं शिक्षण शास्त्र' }, questions: 10, marks: 10, negativeMarkText: '0 (None)', timeText: '30 Minutes (Diagnostic)' },
      { sectionName: { en: 'Mathematics', hi: 'गणित' }, questions: 8, marks: 8, negativeMarkText: '0 (None)' },
      { sectionName: { en: 'Environmental Studies (EVS)', hi: 'पर्यावरण अध्ययन' }, questions: 7, marks: 7, negativeMarkText: '0 (None)' },
      { sectionName: { en: 'Language (Hindi & English)', hi: 'भाषा (हिंदी एवं अंग्रेजी)' }, questions: 5, marks: 5, negativeMarkText: '0 (None)' },
    ],
    categoryCutoffs: { UR: 18, OBC: 16.5, EWS: 18, SC: 16.5, ST: 16.5 },
    categories: (uptetPaper1Mock1 as unknown as TestManifest).categories,
    languages: ['en', 'hi'],
    documentToolUrl: '/uptet-photo-signature-resize/',
    documentToolLabel: 'Resize UPTET Photo (20–50 KB) & Sign',
  },
  'up-police-constable': {
    id: 'up-police-constable',
    slug: 'up-police-constable',
    name: {
      en: 'UP Police Constable 2026–27 (2,954 Posts)',
      hi: 'यूपी पुलिस कांस्टेबल 2026–27 (2,954 पद)',
    },
    authority: 'Uttar Pradesh Police Recruitment & Promotion Board (UPPRPB)',
    officialNotice: 'PRPB-B (Constable Cadre)-18/2026 · Closes 10 Jan 2027',
    badge: 'State Police · 2,954 Posts',
    description: {
      en: 'Free full-length UP Police Constable 2026–27 mock test (150 Qs · 300 Marks · 120 Min · +2 / −0.50) in Hindi & English covering UP GK, General Hindi, Numerical Ability, and Reasoning with worked solutions.',
      hi: 'यूपी पुलिस कांस्टेबल 2026–27 के लिए निःशुल्क पूर्ण मॉक टेस्ट (150 प्रश्न · 300 अंक · 120 मिनट · +2 / −0.50): यूपी जीके, सामान्य हिंदी, गणित एवं तर्कशक्ति (विस्तृत हल सहित)।',
    },
    patternSummary: {
      totalQuestions: 150,
      totalMarks: 300,
      durationMin: 120,
      negativeMarkingText: '−0.50 per wrong answer',
      marksPerCorrect: 2,
      negativeMark: 0.5,
    },
    patternTable: [
      { sectionName: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: 38, marks: 76, negativeMarkText: '−0.50', timeText: '120 Min Total' },
      { sectionName: { en: 'General Hindi', hi: 'सामान्य हिंदी' }, questions: 37, marks: 74, negativeMarkText: '−0.50' },
      { sectionName: { en: 'Numerical & Mental Ability', hi: 'संख्यात्मक एवं मानसिक योग्यता' }, questions: 38, marks: 76, negativeMarkText: '−0.50' },
      { sectionName: { en: 'Mental Aptitude, IQ & Reasoning', hi: 'मानसिक अभिरुचि, बुद्धिलब्धि एवं तर्कशक्ति' }, questions: 37, marks: 74, negativeMarkText: '−0.50' },
    ],
    categoryCutoffs: { UR: 214, OBC: 198, EWS: 187, SC: 178, ST: 146 },
    categories: (upPoliceConstableMock1 as unknown as TestManifest).categories,
    languages: ['hi', 'en'],
    documentToolUrl: '/up-police-constable-photo-signature-resize/',
    documentToolLabel: 'Resize UP Police Constable Sign (140×60 px)',
  },
  'upsc-nda-cds': {
    id: 'upsc-nda-cds',
    slug: 'upsc-nda-cds',
    name: {
      en: 'UPSC NDA I & CDS I 2027 (Defence GS / GAT)',
      hi: 'यूपीएससी एनडीए-I एवं सीडीएस-I 2027 (रक्षा सामान्य ज्ञान)',
    },
    authority: 'Union Public Service Commission (UPSC)',
    officialNotice: 'Notice 3/2027-NDA-I & 4/2027-CDS-I · Applications closed 22 Dec 2026 · Exam 11 Apr 2027',
    badge: 'UPSC Defence',
    description: {
      en: 'Free bilingual General Studies & Science diagnostic mock for UPSC NDA & NA (I) and CDS (I) 2027 (Exam 11 Apr 2027). Features -1/3 negative marking and worked solutions without login.',
      hi: 'UPSC NDA (I) एवं CDS (I) 2027 (परीक्षा 11 अप्रैल 2027) के लिए निःशुल्क सामान्य ज्ञान एवं विज्ञान मॉक टेस्ट — बिना लॉगिन, -1/3 नकारात्मक अंकन एवं व्याख्या सहित।',
    },
    patternSummary: {
      totalQuestions: 20,
      totalMarks: 20,
      durationMin: 25,
      negativeMarkingText: '-0.33 (1/3 of mark)',
      marksPerCorrect: 1,
      negativeMark: 1 / 3,
    },
    patternTable: [
      { sectionName: { en: 'General Science & Defence', hi: 'सामान्य विज्ञान एवं रक्षा' }, questions: 8, marks: 8, negativeMarkText: '-0.33', timeText: '25 Minutes (Starter Mock)' },
      { sectionName: { en: 'Indian Polity & Constitution', hi: 'भारतीय राजव्यवस्था' }, questions: 6, marks: 6, negativeMarkText: '-0.33' },
      { sectionName: { en: 'Geography & History', hi: 'भूगोल एवं इतिहास' }, questions: 6, marks: 6, negativeMarkText: '-0.33' },
    ],
    categoryCutoffs: { UR: 12, OBC: 12, EWS: 12, SC: 11, ST: 11 },
    categories: (upscNdaCdsGkMock1 as unknown as TestManifest).categories,
    languages: ['en', 'hi'],
    documentToolUrl: '/cds-photo-resize/',
    documentToolLabel: 'Resize NDA / CDS Photo & Triple Sign',
  },
  'ibps-sbi-clerk': {
    id: 'ibps-sbi-clerk',
    slug: 'ibps-sbi-clerk',
    name: {
      en: 'IBPS & SBI Clerk / PO Prelims (Banking)',
      hi: 'आईबीपीएस एवं एसबीआई क्लर्क / पीओ प्रारंभिक परीक्षा',
    },
    authority: 'Institute of Banking Personnel Selection (IBPS) & SBI',
    officialNotice: 'IBPS CRP Clerk / PO & SBI Junior Associates Pattern',
    badge: 'Banking CBT',
    description: {
      en: 'Practice high-speed Banking Prelims questions across Simplification, Number Series, Quadratic Equations, Only-a-Few Syllogism, Inequalities, Seating Puzzles, and English with -0.25 negative marking.',
      hi: 'बैंकिंग प्रारंभिक परीक्षा (IBPS/SBI) के लिए सरलीकरण, नंबर सीरीज़, द्विघात समीकरण, सिलॉजिज्म, असमानता और अंग्रेजी का उच्च-गति अभ्यास (-0.25 नकारात्मक अंकन सहित)।',
    },
    patternSummary: {
      totalQuestions: 25,
      totalMarks: 25,
      durationMin: 20,
      negativeMarkingText: '-0.25 (1/4 of mark)',
      marksPerCorrect: 1,
      negativeMark: 0.25,
    },
    patternTable: [
      { sectionName: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता' }, questions: 10, marks: 10, negativeMarkText: '-0.25', timeText: '20 Minutes (Speed Mock)' },
      { sectionName: { en: 'Reasoning Ability', hi: 'तर्कशक्ति योग्यता' }, questions: 10, marks: 10, negativeMarkText: '-0.25' },
      { sectionName: { en: 'English Language', hi: 'अंग्रेजी भाषा' }, questions: 5, marks: 5, negativeMarkText: '-0.25' },
    ],
    categoryCutoffs: { UR: 18, OBC: 16.5, EWS: 16.5, SC: 14.5, ST: 13 },
    categories: (ibpsSbiClerkMock1 as unknown as TestManifest).categories,
    languages: ['en', 'hi'],
    documentToolUrl: '/sbi-clerk-photo-resize/',
    documentToolLabel: 'Resize SBI/IBPS Photo, Sign & Declaration',
  },
  'ibps-rrb-po': {
    id: 'ibps-rrb-po',
    slug: 'ibps-rrb-po',
    name: {
      en: 'IBPS RRB PO — Prelims & Mains Mock Tests (Officer Scale-I)',
      hi: 'IBPS RRB PO — प्रारंभिक एवं मुख्य परीक्षा मॉक टेस्ट (ऑफिसर स्केल-I)',
    },
    authority: 'Institute of Banking Personnel Selection (IBPS)',
    officialNotice: 'CRP RRBs-XV (2026) · Mains Sun 20 Dec 2026',
    badge: 'Banking CBT',
    description: {
      en: 'Free IBPS RRB Officer Scale-I mock tests on the official CRP RRBs-XV pattern: Prelims (80 Qs, 45m, Reasoning + Quant, no English) & Mains (200 Qs, 200 Marks, 120m sectional timers, English or Hindi). No login.',
      hi: 'CRP RRBs-XV पैटर्न पर निःशुल्क IBPS RRB ऑफिसर स्केल-I मॉक टेस्ट: प्रारंभिक (80 प्रश्न, 45 मिनट, बिना अंग्रेजी) एवं मुख्य (200 प्रश्न, 200 अंक, 120 मिनट अनुभागीय टाइमर, अंग्रेजी या हिंदी)।',
    },
    patternSummary: {
      totalQuestions: 200,
      totalMarks: 200,
      durationMin: 120,
      negativeMarkingText: '-1/4 of Q marks (-0.3125 / -0.25 / -0.125)',
      marksPerCorrect: 1,
      negativeMark: 0.25,
    },
    patternTable: [
      { sectionName: { en: 'Reasoning (Mains)', hi: 'तर्कशक्ति (Mains)' }, questions: 40, marks: 50, negativeMarkText: '-0.3125', timeText: '30 Minutes' },
      { sectionName: { en: 'Computer Knowledge (Mains)', hi: 'कंप्यूटर ज्ञान' }, questions: 40, marks: 20, negativeMarkText: '-0.125', timeText: '15 Minutes' },
      { sectionName: { en: 'General Awareness (Mains)', hi: 'सामान्य जागरूकता' }, questions: 40, marks: 40, negativeMarkText: '-0.25', timeText: '15 Minutes' },
      { sectionName: { en: 'English OR Hindi Language (Mains)', hi: 'अंग्रेजी या हिंदी भाषा' }, questions: 40, marks: 40, negativeMarkText: '-0.25', timeText: '30 Minutes' },
      { sectionName: { en: 'Quantitative Aptitude (Mains)', hi: 'मात्रात्मक अभियोग्यता' }, questions: 40, marks: 50, negativeMarkText: '-0.3125', timeText: '30 Minutes' },
    ],
    categoryCutoffs: { UR: 0, OBC: 0, EWS: 0, SC: 0, ST: 0 },
    languages: ['en', 'hi'],
    documentToolUrl: '/ibps-photo-signature-resize/',
    documentToolLabel: 'Resize IBPS Photo, Sign, Thumb & Declaration',
  },
};

export function getExamsList(): ExamInfo[] {
  return Object.values(examsMetadata);
}

export function getExamById(examId: string): ExamInfo | null {
  return examsMetadata[examId] || null;
}

export function getTestsByExam(examId: string): TestManifest[] {
  return testsByExam[examId] || [];
}

export function getMockTestBySlug(slug: string): TestManifest | null {
  return allMockTests[slug] || null;
}

export function getNtpcTests(): TestManifest[] {
  return testsByExam['rrb-ntpc'] || [];
}

export function getMockTestByExamAndSlug(examId: string, slug: string): TestManifest | null {
  const tests = testsByExam[examId] || [];
  return tests.find((t) => t.slug === slug) || null;
}
