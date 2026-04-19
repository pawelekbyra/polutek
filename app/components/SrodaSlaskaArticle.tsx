import React from 'react';
import { CaseFile, FormattedText } from './InvestigativeUI';

export const SrodaSlaskaArticle = ({ t }: { t: any }) => {
  return (
    <article className="max-w-3xl mx-auto px-6 pt-4 pb-0 flex-grow w-full z-10 relative">
      <div
        className="prose prose-stone prose-lg max-w-none article-prose font-serif text-lg leading-relaxed"
        style={{ color: '#000000', opacity: 1, WebkitFontSmoothing: 'none' }}
      >
        <p className="drop-cap mt-0">
          <FormattedText text={t.article.p1} />
        </p>

        <h2 className="not-prose section-heading text-4xl font-black tracking-tighter text-black uppercase border-b-4 border-black mb-6 mt-16 font-display">
          {t.article.sectionMissingDocument}
        </h2>

        <p className="mt-4">
          <FormattedText text={t.article.pMissingDocument1} />
        </p>

        <p className="mt-4">
          <FormattedText text={t.article.pMissingDocument2} />
        </p>

        <CaseFile title={t.article.caseFileOfficialLetterTitle} t={t}>
          <FormattedText text={t.article.caseFileOfficialLetter} />
        </CaseFile>

        <h2 className="not-prose section-heading text-4xl font-black tracking-tighter text-black uppercase border-b-4 border-black mb-6 mt-16 font-display">
          {t.article.sectionProsecutorSafe}
        </h2>

        <p className="mt-4">
          <FormattedText text={t.article.pProsecutorSafe1} />
        </p>

        <p className="mt-4">
          <FormattedText text={t.article.pProsecutorSafe2} />
        </p>

        <h2 className="not-prose section-heading text-4xl font-black tracking-tighter text-black uppercase border-b-4 border-black mb-6 mt-16 font-display">
          {t.article.sectionTrzebnica}
        </h2>

        <p className="mt-4">
          <FormattedText text={t.article.pTrzebnica1} />
        </p>

        <p className="mt-4">
          <FormattedText text={t.article.pTrzebnica2} />
        </p>

        <h2 className="not-prose section-heading text-4xl font-black tracking-tighter text-black uppercase border-b-4 border-black mb-6 mt-16 font-display">
          {t.article.sectionWhoGuards}
        </h2>

        <p className="mt-4">
          <FormattedText text={t.article.pWhoGuards1} />
        </p>

        <p className="mt-4">
          <FormattedText text={t.article.pWhoGuards2} />
        </p>

        <p className="mt-8 font-bold italic">
          <FormattedText text={t.article.pConclusion} />
        </p>

        <div className="not-prose mt-12 mb-4 flex justify-end relative z-10">
          <div className="text-right border-r-4 border-black pr-4">
            <span className="block font-black text-black uppercase text-xl font-display tracking-widest leading-none">
              {t.article.signatureName}
            </span>
            <span className="block text-[10px] text-black/60 font-mono mt-1 uppercase tracking-tighter leading-tight">
              {t.article.signatureTitle}
            </span>
            <span className="block text-[10px] text-black/40 font-mono mt-0.5 italic lowercase tracking-tight">
              {t.article.authorEmail || 'kontakt@nasza-gazetka.pl'}
            </span>
          </div>
        </div>

        <div className="mt-10 text-center pb-12">
          <a
            href="https://www.nasza-gazetka.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-serif text-base font-bold text-black/60 hover:text-black hover:bg-[#e8d154]/20 transition-all underline decoration-1 underline-offset-8 mt-4 px-4 py-2 tracking-[0.2em]"
          >
            WWW.NASZA-GAZETKA.PL
          </a>
        </div>
      </div>
    </article>
  );
};
