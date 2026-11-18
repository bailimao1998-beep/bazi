import {
  buildAtomicNatalFacts,
} from "../atomicNatalFactEngine.js";

import {
  buildNatalFeatureVector,
} from "../natalFeatureVector.js";

import {
  composeNatalImages,
} from "../natalImageComposer.js";

import {
  composeContractNatalImages,
} from "../composition/composeContractNatalImages.js";

import {
  compareNatalCompositionShadow,
} from "../composition/compareNatalCompositionShadow.js";

import {
  buildContractNatalHitList,
} from "../composition/buildContractNatalHitList.js";

import {
  buildNatalMasterSummary,
} from "../natalMasterSummaryEngine.js";

import {
  CONTRACT_DOMAIN_ENGINE_VERSION,
  buildFactDrivenDomainReport,
} from "../domains/domainPortraitEngineV2.js";

import {
  buildDomainStructureVerdicts,
} from "../domains/buildDomainStructureVerdicts.js";

import {
  buildNatalAiEvidencePack,
} from "../ai/buildNatalAiEvidencePack.js";

import {
  buildNatalStructureSynopsis,
} from "../structure/buildNatalStructureSynopsis.js";

import {
  buildNatalProfessionalContext,
} from "../professional/buildNatalProfessionalContext.js";

import {
  buildNatalProfessionalPatterns,
} from "../professional/buildNatalProfessionalPatterns.js";

import {
  mergeNatalProfessionalImages,
} from "../professional/mergeNatalProfessionalImages.js";

/**
 * 原局报告第二版总入口。
 *
 * 数据顺序：
 *
 * 排盘数据
 * → 特征向量
 * → 基础事实和高阶规则
 * → 事实去重与冲突处理
 * → 原局取象
 * → 命理总批
 * → 十二维画像
 */
export function buildNatalImageReport({
  chart,
  baseBaziViewModel,
} = {}) {
  const safeChart =
    chart ?? {};

  const viewModel =
    baseBaziViewModel ?? {};

  /*
   * 第一层：机器特征。
   */
  const featureVector =
    buildNatalFeatureVector({
      chart: safeChart,
      baseBaziViewModel:
        viewModel,
    });

  const structureSynopsis =
    buildNatalStructureSynopsis(
      featureVector,
    );

  const professionalContext =
    buildNatalProfessionalContext(
      featureVector,
    );
  /*
   * 第二层：
   * 基础事实、高阶规则、去重和冲突。
   */
  const atomicFacts =
    buildAtomicNatalFacts(
      featureVector,
    );

  const contractComposition =
    composeContractNatalImages({
      facts: atomicFacts.contractFacts,
    });
  const professionalPatterns =
    buildNatalProfessionalPatterns({
      structureSynopsis,
      professionalContext,

      workChains:
        featureVector.workChains ??
        {},
    });

  const mergedComposition =
    mergeNatalProfessionalImages({
      contractImages:
        contractComposition.images ??
        [],

      professionalImages:
        professionalPatterns.images ??
        [],
    });

  const productionCompositionImages =
    mergedComposition.images;
  /*
   * 第三层：
   * 核心主象、支持象、矛盾象和条件象。
   */
  const composed =
    composeNatalImages({
        featureVector,
        structureSynopsis,
        professionalContext,
        atomicFacts,
    });

  const contractCompositionComparison =
    compareNatalCompositionShadow({
      legacyItems:
        composed.hitList?.all ?? [],
      contractImages:
        contractComposition.images ??
        [],
    });

  const contractHitList =
    buildContractNatalHitList({
      images:
        productionCompositionImages,
      facts:
        atomicFacts.contractFacts ??
        [],
      scope: "natal",
    });

  const fallbackReasons = [];
  const hasValidContractHitList =
    Boolean(contractHitList) &&
    Array.isArray(contractHitList.all);
  const productionHitList =
    hasValidContractHitList
      ? contractHitList
      : composed.hitList;

  if (!hasValidContractHitList) {
    fallbackReasons.push(
      "contract_hit_list_invalid",
    );
  }

  /*
   * 第四层：
   * 由同一批合同事实路由到十二维度。
   */
const legacyDomainResult =
  buildFactDrivenDomainReport({
    featureVector,
structureSynopsis,
professionalContext,
atomicFacts,

    contractFacts:
      atomicFacts.facts ?? [],

    compositionImages: [],

    hitList:
      composed.hitList,

    scope: "natal",
  });

const domainResult =
  buildFactDrivenDomainReport({
    featureVector,
    structureSynopsis,
    atomicFacts,

    contractFacts:
      atomicFacts.contractFacts ?? [],

    compositionImages:
      productionCompositionImages,

    hitList:
      productionHitList,

    scope: "natal",
  });

  const domainEvidence =
    domainResult.domainEvidence;

  const twelveDomains =
    domainResult.twelveDomains;

  /*
   * 结构断语层：把关系×宫位×星位翻译成事实性断语挂到各领域，
   * 领域卡正文由此获得"断命感"（档位模板降为兜底）。
   */
  const structureVerdicts =
    buildDomainStructureVerdicts({
      pillars: featureVector.pillars,
      relations: featureVector.relations,
      dayMaster: featureVector.dayMaster,
      gender: featureVector.meta?.gender,
      strengthState:
        structureSynopsis?.dayMaster?.strengthState,
      relationshipRoleProfile:
        featureVector.relationshipRoleProfile,
    });

  for (const domain of twelveDomains) {
    const entry = structureVerdicts[domain.key];
    if (entry) {
      domain.structureVerdicts = entry.verdicts;
      domain.checkPoints = entry.checks;
    }
  }

  /*
   * 第五层：
   * 命理总批只归纳合同组合象与十二领域。
   */
  const legacyMasterSummary =
    buildNatalMasterSummary({
      featureVector,
      structureSynopsis,
      professionalContext,
      professionalPatterns,
      mergedComposition,
      atomicFacts,
      coreImages:
        composed.coreImages,
    });

  const masterSummary =
    buildNatalMasterSummary({
      featureVector,
      structureSynopsis,

      professionalContext,

      facts:
        atomicFacts.contractFacts ?? [],

      compositionImages:
      productionCompositionImages,

      hitList:
        productionHitList,

      twelveDomains,
      scope: "natal",
    });

  const natalAiEvidencePack =
    buildNatalAiEvidencePack({
      chart:
        safeChart,

      featureVector,

      structureSynopsis,

      professionalContext,
      professionalPatterns,
      contractFacts:
        atomicFacts.contractFacts ??
        [],

      compositionImages:
        productionCompositionImages,

      hitList:
        productionHitList,

      twelveDomains,

      masterSummary,

      scope:
        "natal",
    });

  return {
    /*
     * 现有页面兼容字段。
     */
    summary:
      composed.summary,

    imageCards:
      composed.imageCards,

    keySignals:
      composed.keySignals,

    weakSignals:
      composed.weakSignals,

    needVerify:
      composed.needVerify,

    featureVector,
    structureSynopsis,
    professionalContext,
    professionalPatterns,
    mergedComposition,
    atomicFacts,
    domainEvidence,
    twelveDomains,

    hitList:
      productionHitList,

    /*
     * 原局第二版正式字段。
     */
    engineVersion:
      "natal-v2",

    domainEngineVersion:
      CONTRACT_DOMAIN_ENGINE_VERSION,

    resolvedFacts:
      atomicFacts.facts,

    suppressedFacts:
      atomicFacts.suppressedFacts ??
      [],

    coreImages:
      composed.coreImages,

    masterSummary,

    natalAiEvidencePack,

    /*
     * 调试数据。
     */
    natalDebug: {
      engineVersion:
        "natal-v2",

      domainEngineVersion:
        CONTRACT_DOMAIN_ENGINE_VERSION,

      featureVector,
      structureSynopsis,
      atomicFacts,
      professionalContext,
      professionalPatterns,
      mergedComposition,

      productionCompositionImages,
      resolvedFacts:
        atomicFacts.facts,

      suppressedFacts:
        atomicFacts.suppressedFacts ??
        [],

      coreImages:
        composed.coreImages,

      legacyMasterSummary,

      contractMasterSummary:
        masterSummary,

      masterSummary,

      legacyTwelveDomains:
        legacyDomainResult.twelveDomains,

      legacyDomainReport: {
        domainEngineVersion: "domain-v2",
        domainEvidence:
          legacyDomainResult.domainEvidence,
        twelveDomains:
          legacyDomainResult.twelveDomains,
      },

      contractTwelveDomains:
        twelveDomains,

      domainEvidence,
      twelveDomains,

      legacyHitList:
        composed.hitList,

      contractHitList,

      hitList:
        productionHitList,

      hitListGroups:
        productionHitList,

      factEngineDebug:
        atomicFacts.debug ??
        {},

      contractComposition,

      contractCompositionShadow:
        contractComposition,

      contractCompositionComparison,

      contractHitList,

      contractHitListPreview:
        contractHitList,

      natalAiEvidencePack,

      displayedHitListSource:
        hasValidContractHitList
          ? "merged"
          : "legacy",

      displayedDomainSource:
        "contract",

      displayedMasterSummarySource:
        "contract",

      fallbackReasons,
    },
  };
}
