import React from 'react';
import type { Question, TestManifest, CandidateResponse, MockLang } from '../../types/mockTest';
import { tr, loc, locOptions, fmtMark, penaltyLabel } from './mockI18n';

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  manifest: TestManifest;
  lang: MockLang;
}

export const InstructionsModal: React.FC<InstructionsModalProps> = ({
  isOpen,
  onClose,
  manifest,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
        <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {tr(lang, 'General Exam Instructions', 'परीक्षा निर्देश एवं सामान्य नियम', 'परीक्षेच्या सर्वसाधारण सूचना')}
          </h2>
          <button
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white">
              {tr(lang, '1. Exam Structure & Marking Scheme:', '1. परीक्षा संरचना एवं अंकन:', '1. परीक्षेची रचना व गुणदान पद्धत:')}
            </h3>
            <ul className="mt-1 list-inside list-disc space-y-1 pl-2">
              <li>
                {tr(lang, `Total Duration: ${manifest.durationMin} minutes. Total Questions: ${manifest.questions.length}.`, `कुल समय: ${manifest.durationMin} मिनट। कुल प्रश्न: ${manifest.questions.length}।`, `एकूण वेळ: ${manifest.durationMin} मिनिटे. एकूण प्रश्न: ${manifest.questions.length}.`)}
              </li>
              <li>
                {tr(lang, `+${manifest.marksPerCorrect} mark(s) awarded for each correct response.`, `प्रत्येक सही उत्तर के लिए +${manifest.marksPerCorrect} अंक प्रदान किया जाएगा।`, `प्रत्येक बरोबर उत्तरासाठी +${manifest.marksPerCorrect} गुण.`)}
              </li>
              <li>
                <strong className="text-red-600 dark:text-red-400">
                  {tr(lang, `Negative Marking: ${penaltyLabel(manifest, lang)} will be deducted for each incorrect response.`, `प्रत्येक गलत उत्तर के लिए ${penaltyLabel(manifest, lang)} काटा जाएगा।`, `प्रत्येक चुकीच्या उत्तरासाठी ${penaltyLabel(manifest, lang)} वजा होतील.`)}
                </strong>
              </li>
              <li>
                {tr(lang, 'No marks are deducted for unattempted questions.', 'अनुत्तरित प्रश्नों के लिए कोई अंक नहीं काटा जाएगा।', 'न सोडवलेल्या प्रश्नांसाठी गुण वजा होत नाहीत.')}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white">
              {tr(lang, '2. Question Palette Legend:', '2. प्रश्न पैलेट प्रतीकों का अर्थ:', '2. प्रश्न सूचीतील चिन्हांचा अर्थ:')}
            </h3>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-emerald-600 text-xs font-bold text-white">
                  ✓
                </span>
                <span>{tr(lang, 'Answered', 'Answered (उत्तर दिया)', 'उत्तर दिले')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-rose-600 text-xs font-bold text-white">
                  ✗
                </span>
                <span>{tr(lang, 'Not Answered', 'Not Answered (उत्तर नहीं दिया)', 'उत्तर दिले नाही')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded border border-slate-300 bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  -
                </span>
                <span>{tr(lang, 'Not Visited', 'Not Visited (देखा नहीं)', 'पाहिले नाही')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-purple-700 text-xs font-bold text-white">
                  ?
                </span>
                <span>{tr(lang, 'Marked for Review', 'Marked for Review (पुनरावलोकन हेतु)', 'पुनरावलोकनासाठी चिन्हांकित')}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <span className="relative flex h-7 w-7 items-center justify-center rounded bg-purple-700 text-xs font-bold text-white">
                  ?
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-1 ring-white" />
                </span>
                <span>
                  {tr(lang, 'Answered & Marked for Review (Evaluated in scoring)', 'Answered & Marked for Review (मूल्यांकन में गिना जाएगा)', 'उत्तर दिले व चिन्हांकित (गुणांकनात धरले जाईल)')}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-white">
              {tr(lang, '3. Navigation & Submission:', '3. नेविगेशन एवं सबमिशन:', '3. प्रश्नांमध्ये फिरणे व सबमिशन:')}
            </h3>
            <ul className="mt-1 list-inside list-disc space-y-1 pl-2">
              <li>
                {tr(lang, 'You can freely switch between Sections at any time.', 'आप किसी भी समय शीर्ष टैब द्वारा अनुभागों (Sections) के बीच स्वतंत्र रूप से जा सकते हैं।', 'तुम्ही कधीही विभाग बदलू शकता.')}
              </li>
              <li>
                {tr(lang, 'Always click "Save & Next" to save your answer.', 'उत्तर सुरक्षित करने के लिए हमेशा "Save & Next" बटन दबाएं।', 'उत्तर जतन करण्यासाठी नेहमी "जतन करा व पुढे" दाबा.')}
              </li>
              <li>
                {tr(lang, 'The test will auto-submit when the countdown reaches 00:00.', 'समय समाप्त होने पर टेस्ट अपने-आप सबमिट हो जाएगा।', 'वेळ 00:00 झाल्यावर परीक्षा आपोआप सबमिट होईल.')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t pt-4 dark:border-slate-800">
          <button
            onClick={onClose}
            className="rounded bg-sky-600 px-5 py-2 font-medium text-white hover:bg-sky-700"
          >
            {tr(lang, 'Close Instructions', 'निर्देश बंद करें', 'सूचना बंद करा')}
          </button>
        </div>
      </div>
    </div>
  );
};

interface QuestionPaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: Question[];
  lang: MockLang;
  marksPerCorrect: number;
  negativeMark: number;
}

export const QuestionPaperModal: React.FC<QuestionPaperModalProps> = ({
  isOpen,
  onClose,
  questions,
  lang,
  marksPerCorrect,
  negativeMark,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white pb-3 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              {tr(lang, 'Complete Question Paper View', 'संपूर्ण प्रश्न पत्र (Question Paper View)', 'संपूर्ण प्रश्नपत्रिका')}
            </h2>
            <p className="text-xs text-slate-500">
              {tr(lang, 'View all questions simultaneously', 'सभी प्रश्न एक साथ देखें', 'सर्व प्रश्न एकत्र पाहा')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 space-y-6">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-lg border border-slate-200 p-4 dark:border-slate-800"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Q.{idx + 1} ({q.section.toUpperCase()} · {loc(q.topicName, lang)})
                </span>
                <span>{tr(lang, 'Marks', 'अंक', 'गुण')}: +{fmtMark(marksPerCorrect)}, -{fmtMark(negativeMark)}</span>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm font-medium text-slate-800 dark:text-slate-100">
                {loc(q.text, lang)}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                {locOptions(q.options, lang).map((opt, oIdx) => (
                  <div
                    key={oIdx}
                    className="flex items-center gap-2 rounded border border-slate-100 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <span className="font-bold text-slate-500">
                      ({String.fromCharCode(65 + oIdx)})
                    </span>
                    <span>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t pt-4 dark:border-slate-800">
          <button
            onClick={onClose}
            className="rounded bg-slate-700 px-5 py-2 font-medium text-white hover:bg-slate-800"
          >
            {tr(lang, 'Return to Test', 'परीक्षा स्क्रीन पर लौटें', 'परीक्षेकडे परत जा')}
          </button>
        </div>
      </div>
    </div>
  );
};

interface SubmitConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  manifest: TestManifest;
  responses: Record<string, CandidateResponse>;
  lang: MockLang;
}

export const SubmitConfirmModal: React.FC<SubmitConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  manifest,
  responses,
  lang,
}) => {
  if (!isOpen) return null;

  let answered = 0;
  let notAnswered = 0;
  let notVisited = 0;
  let marked = 0;
  let markedAndAnswered = 0;

  manifest.questions.forEach((q) => {
    const state = responses[q.id]?.state || 'NOT_VISITED';
    if (state === 'ANSWERED') answered++;
    else if (state === 'NOT_ANSWERED') notAnswered++;
    else if (state === 'MARKED_FOR_REVIEW') marked++;
    else if (state === 'ANSWERED_AND_MARKED_FOR_REVIEW') markedAndAnswered++;
    else notVisited++;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          {tr(lang, 'Confirm Test Submission', 'टेस्ट सबमिट करने की पुष्टि करें', 'परीक्षा सबमिट करण्याची खात्री करा')}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {tr(lang, 'Are you sure you want to submit your test? You cannot make further changes after submission.', 'क्या आप वाकई टेस्ट सबमिट करना चाहते हैं? सबमिशन के बाद आप उत्तर नहीं बदल सकेंगे।', 'तुम्हाला खरोखर परीक्षा सबमिट करायची आहे का? सबमिट केल्यानंतर उत्तरे बदलता येणार नाहीत.')}
        </p>

        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="p-2 font-semibold">{tr(lang, 'Status', 'स्थिति', 'स्थिती')}</th>
                <th className="p-2 text-right font-semibold">{tr(lang, 'Count', 'प्रश्न संख्या', 'संख्या')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-2 text-emerald-600 font-medium">✓ {tr(lang, 'Answered', 'उत्तर दिया (Answered)', 'उत्तर दिले')}</td>
                <td className="p-2 text-right font-bold">{answered}</td>
              </tr>
              <tr>
                <td className="p-2 text-rose-600 font-medium">✗ {tr(lang, 'Not Answered', 'उत्तर नहीं दिया (Not Answered)', 'उत्तर दिले नाही')}</td>
                <td className="p-2 text-right font-bold">{notAnswered}</td>
              </tr>
              <tr>
                <td className="p-2 text-purple-600 font-medium">? {tr(lang, 'Marked for Review', 'पुनरावलोकन हेतु (Marked for Review)', 'पुनरावलोकनासाठी चिन्हांकित')}</td>
                <td className="p-2 text-right font-bold">{marked}</td>
              </tr>
              <tr>
                <td className="p-2 text-purple-700 font-medium">?✓ {tr(lang, 'Answered & Marked', 'उत्तर दिया एवं चिह्नित (Answered & Marked)', 'उत्तर दिले व चिन्हांकित')}</td>
                <td className="p-2 text-right font-bold">{markedAndAnswered}</td>
              </tr>
              <tr>
                <td className="p-2 text-slate-500 font-medium">- {tr(lang, 'Not Visited', 'देखा नहीं (Not Visited)', 'पाहिले नाही')}</td>
                <td className="p-2 text-right font-bold">{notVisited}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {tr(lang, 'Cancel & Resume', 'रद्द करें (वापस जाएं)', 'रद्द करा व पुढे सोडवा')}
          </button>
          <button
            onClick={onConfirm}
            className="rounded bg-emerald-600 px-5 py-2 text-sm font-bold text-white shadow hover:bg-emerald-700"
          >
            {tr(lang, 'Yes, Submit Test', 'हाँ, सबमिट करें', 'होय, सबमिट करा')}
          </button>
        </div>
      </div>
    </div>
  );
};
