import type { GenericSiloServiceProfile } from './types';

export const GENERIC_SILO_SERVICES_PART_2: GenericSiloServiceProfile[] = [
  // ─────────────────────────────── GENOMIC SEQUENCING (14) ───────────────────────────────
  {
    slug: 'whole-genome-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Whole Genome Sequencing (WGS)',
    metaTitle: 'Whole Genome Sequencing (30× WGS) Test | Henotic',
    metaDescription:
      'Clinical 30× Whole Genome Sequencing reading coding, non-coding & structural DNA (~3B bp) + mtDNA for rare disease & negative prior WES. ACMG report.',
    h1: 'Whole Genome Sequencing (30× Clinical WGS)',
    tagline: 'Comprehensive ~3 billion bp DNA analysis beyond exome capture gaps.',
    quickAnswer:
      'Clinical Whole Genome Sequencing (WGS) reads nearly 99% of human nuclear DNA — both protein-coding exons and deep intronic/regulatory non-coding regions — alongside structural rearrangements, CNVs, repeat expansions, and mitochondrial DNA from a single 4 mL EDTA blood sample. It delivers maximum diagnostic yield after negative WES/CMA or in urgent rare-disease cases.',
    clinicalIndications: [
      'Complex rare genetic disease with negative or inconclusive prior WES/CMA',
      'Critically ill neonates/pediatric patients needing broad first-tier answers',
      'Unexplained developmental delay, epilepsy, ataxia, or multi-organ syndromes',
      'Suspected deep intronic splicing, balanced translocations, or structural variants',
    ],
    preparationSteps: [
      'No fasting needed — single 4 mL EDTA blood draw via home or center pickup',
      'Provide clinical HPO summary, family pedigree, and prior negative lab reports',
      'Complete signed genomic informed consent before laboratory sequencing begins',
    ],
    sampleOrModality: '4 mL EDTA Whole Blood · 30× Short-Read WGS + mtDNA',
    reportTat: '3–5 Weeks (ACMG/AMP Report)',
    clinicalNote:
      'Covers ~98% more DNA than Whole Exome Sequencing (WES) without probe-capture bias; pair with Trio parental samples to maximize de novo diagnostic yield.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734935001', label: 'Whole genome sequencing' },
    faqs: [
      {
        question: 'When should I choose WGS instead of Whole Exome Sequencing?',
        answer: 'Choose WGS when prior WES/microarray was uninformative, when structural/deep-intronic mutations are suspected, or when broad uniform coverage across GC-rich exons matters critically.',
      },
      {
        question: 'Does WGS detect mitochondrial DNA and copy number variants?',
        answer: 'Yes. Modern clinical WGS pipelines call SNVs, small indels, large CNVs, structural breakpoints, and mitochondrial variants from the same run.',
      },
      {
        question: 'What is included in the ACMG-classified WGS report?',
        answer: 'Board-certified geneticists report Pathogenic, Likely Pathogenic, and phenotype-relevant VUS findings with inheritance pattern, recurrence risk, and optional counseling.',
      },
      {
        question: 'Can raw FASTQ/VCF data be reanalyzed later?',
        answer: 'Yes — periodic reanalysis against newly discovered disease genes can solve cases months or years later without drawing a new blood sample.',
      },
    ],
  },
  {
    slug: 'targeted-gene-panel',
    category: 'genomic-sequencing',
    displayName: 'Targeted Gene Panel (NGS)',
    metaTitle: 'Targeted Gene Panel NGS Test (10–500 Genes) | Henotic',
    metaDescription:
      'Focused NGS Targeted Gene Panels for epilepsy, cardiomyopathy, BRCA/hereditary cancer, renal & neuromuscular disorders. Fast TAT & lower VUS rate.',
    h1: 'Targeted Gene Panel Sequencing (Disease-Focused NGS)',
    tagline: 'Ultra-deep focused gene panels with faster TAT & fewer uncertain hits.',
    quickAnswer:
      'Targeted Gene Panels sequence curated sets of 10 to 500+ genes proven to cause a specific medical condition — such as hereditary breast/ovarian cancer, inherited arrhythmias, epilepsy, hearing loss, or muscular dystrophy. Focused capture delivers deeper read coverage, faster turnaround, lower cost, and far fewer variants of uncertain significance (VUS) than genome-wide assays.',
    clinicalIndications: [
      'Hereditary cancer risk panels (BRCA1/2, Lynch syndrome, PALB2, ATM, CHEK2)',
      'Inherited cardiac conditions (HCM, DCM, LQTS, Brugada, familial hypercholesterolemia)',
      'Defined neuro/metabolic panels (epilepsy, neuropathy, ataxia, MODY diabetes)',
      'Focused pediatric hearing loss, retinal dystrophy, or polycystic kidney disease',
    ],
    preparationSteps: [
      'No fasting required — routine 4 mL EDTA venous blood sample',
      'Specify exact suspected syndrome or share prior positive family mutation report',
      'Complete consent specifying whether secondary findings review is requested',
    ],
    sampleOrModality: '4 mL EDTA Blood · Hybrid-Capture Targeted NGS Panel',
    reportTat: '2–3 Weeks (ACMG Report)',
    clinicalNote:
      'First-choice cost-efficient NGS test when phenotype points clearly to a known gene family; upgrade to WES/WGS if the focused panel returns negative.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '721970006', label: 'Targeted gene panel sequencing' },
    faqs: [
      {
        question: 'Why pick a targeted panel instead of WES or WGS?',
        answer: 'Focused panels read fewer genes at higher uniform depth, cut down confusing VUS findings dramatically, report faster, and cost less when your clinical diagnosis is specific.',
      },
      {
        question: 'Can a negative targeted panel miss a newly discovered gene?',
        answer: 'Yes — panels only cover curated genes included at design time. If suspicion stays high after a negative panel, expanding to WES or WGS is the logical next step.',
      },
      {
        question: 'Do targeted panels detect exon deletions (CNVs)?',
        answer: 'Most modern clinical panels include bioinformatic CNV calling (and MLPA confirmation where necessary) for high-priority genes like BRCA1/2 and DMD.',
      },
      {
        question: 'Is doorstep blood pickup available?',
        answer: 'Yes — 24/7 home phlebotomy collects EDTA tubes across all covered cities with ambient cold-chain handling.',
      },
    ],
  },
  {
    slug: 'next-generation-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Next-Generation Sequencing (NGS)',
    metaTitle: 'Next-Generation Sequencing (NGS) Testing | Henotic',
    metaDescription:
      'Clinical Next-Generation Sequencing (NGS) spanning germline rare disease, hereditary cancer, somatic oncology & infectious panels with ISO 15189 QC.',
    h1: 'Next-Generation Sequencing (NGS) Diagnostics',
    tagline: 'High-throughput parallel DNA/RNA sequencing across clinical specialties.',
    quickAnswer:
      'Next-Generation Sequencing (NGS) reads millions of DNA or RNA fragments simultaneously, transforming single-gene sequential testing into rapid multi-gene, exome, genome, and tumor profiling. Under ISO 15189 quality workflows, our network routes samples to the exact NGS depth and assay — panel, exome, genome, RNA, or somatic oncology — matched to your clinical question.',
    clinicalIndications: [
      'Selecting the right multi-gene panel, exome, or genome assay for complex cases',
      'Hereditary disease screening when multiple overlapping genes must be checked',
      'Precision oncology mutation profiling guiding targeted drug selection',
      'Re-evaluating families with inconclusive older Sanger/single-gene testing',
    ],
    preparationSteps: [
      'No fasting needed for standard EDTA blood germline NGS testing',
      'Share physician indication notes so our desk matches exact assay scope',
      'Ensure signed genomic consent accompanies every NGS submission',
    ],
    sampleOrModality: 'Multi-Assay Clinical Short/Long-Read NGS Platform',
    reportTat: '2–5 Weeks (Assay-Dependent)',
    clinicalNote:
      'Serves as the core umbrella specialty connecting Focused Gene Panels, WES, WGS, RNA-seq, and Tumor Oncology sequencing workflows.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '713651008', label: 'Next generation sequencing' },
    faqs: [
      {
        question: 'What makes NGS superior to older Sanger sequencing?',
        answer: 'Sanger reads one tiny DNA fragment accurately at a time. NGS reads tens to thousands of genes in parallel, slashing cost per gene and turnaround dramatically.',
      },
      {
        question: 'Does NGS still need Sanger confirmation sometimes?',
        answer: 'Yes — labs routinely confirm low-depth, borderline, or high-impact clinically actionable variants with orthogonal Sanger or MLPA verification before final reporting.',
      },
      {
        question: 'What blood volume is needed for clinical NGS?',
        answer: 'A single 4 mL purple-top EDTA blood tube supplies ample leukocyte DNA for standard germline NGS assays.',
      },
      {
        question: 'Are clinical geneticists available to help pick the right NGS test?',
        answer: 'Yes — pre-test counseling matches your medical question to the leanest, highest-yield NGS assay before you commit.',
      },
    ],
  },
  {
    slug: 'rna-sequencing',
    category: 'genomic-sequencing',
    displayName: 'RNA Sequencing (RNA-Seq)',
    metaTitle: 'Clinical RNA Sequencing (RNA-Seq) Test | Henotic',
    metaDescription:
      'Clinical RNA-seq resolves ambiguous DNA splice variants (VUS), outlier gene expression & actionable cancer gene fusions using stabilized PAXgene/FFPE.',
    h1: 'Clinical RNA Sequencing (RNA-Seq)',
    tagline: 'Functional mRNA analysis resolving splice VUS & oncogenic fusions.',
    quickAnswer:
      'Clinical RNA Sequencing analyzes actively transcribed messenger RNA rather than static DNA. It confirms whether ambiguous intronic or splice-site variants discovered on WES/WGS actually break protein coding (upgrading VUS findings), quantifies outlier gene expression, and detects actionable tyrosine-kinase gene fusions in solid tumors and leukemias.',
    clinicalIndications: [
      'Resolving splice-region Variants of Uncertain Significance (VUS) from WES/WGS',
      'Detecting actionable gene fusions (ALK, ROS1, RET, NTRK, BCR-ABL) in oncology',
      'Diagnosing rare Mendelian diseases with negative DNA-only sequencing',
      'Characterizing abnormal exon-skipping or mono-allelic expression patterns',
    ],
    preparationSteps: [
      'Uses specialized PAXgene RNA blood tubes, fresh biopsy, or qualified FFPE block',
      'Do not use standard expired EDTA tubes — coordinate RNA kit pickup ahead',
      'Attach prior DNA WES/WGS VUS coordinates to guide targeted splicing review',
    ],
    sampleOrModality: 'PAXgene RNA / FFPE Tissue · Clinical RNA-Seq',
    reportTat: '3–4 Weeks',
    clinicalNote:
      'Functional RNA evidence complements static DNA sequencing — best deployed when splicing defects or oncogenic fusions are suspected.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734936000', label: 'RNA sequencing' },
    faqs: [
      {
        question: 'Why does RNA-seq use special PAXgene collection tubes?',
        answer: 'RNA degrades rapidly after leaving the body. PAXgene stabilizer locks RNA expression profiles instantly at room temperature during transport.',
      },
      {
        question: 'Can RNA-seq solve a negative Whole Exome Sequencing case?',
        answer: 'Yes — adding functional RNA testing raises diagnostic yield in rare disease cohorts by ~10–15% by exposing hidden splicing errors missed by DNA alone.',
      },
      {
        question: 'Is blood RNA-seq enough for brain or muscle disorders?',
        answer: 'Not every disease gene expresses in blood cells; specialists check tissue expression databases first and advise skin fibroblast or muscle samples if needed.',
      },
      {
        question: 'How does RNA-seq improve cancer fusion detection?',
        answer: 'DNA panels miss fusions hidden in vast repetitive introns, whereas RNA-seq reads the mature spliced fusion junction directly with high sensitivity.',
      },
    ],
  },
  {
    slug: 'transcriptome-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Transcriptome Sequencing',
    metaTitle: 'Transcriptome Sequencing (Expression & Pathways) | Henotic',
    metaDescription:
      'High-depth transcriptome profiling measuring genome-wide mRNA expression, immune signatures, alternative splicing & pathways for oncology and research.',
    h1: 'Transcriptome Sequencing & Expression Profiling',
    tagline: 'System-wide gene expression, isoform switching & pathway quantification.',
    quickAnswer:
      'Transcriptome sequencing measures the real-time abundance of expressed RNA transcripts, isoforms, and non-coding RNAs across the active genome. Unlike targeted splice checks, transcriptome profiling illuminates pathway activation, immune microenvironment signatures, differential drug-response profiles, and complex isoform switching in oncology and translational diagnostics.',
    clinicalIndications: [
      'Tumor immune microenvironment and pathway activation profiling',
      'Evaluating differential expression signatures in complex hematology cases',
      'Translational clinical studies requiring multi-isoform quantification',
      'Investigating non-coding lncRNA and regulatory transcript abnormalities',
    ],
    preparationSteps: [
      'Requires stabilized PAXgene RNA blood, RNAlater tissue, or verified FFPE curl',
      'Confirm tumor cellularity/RIN quality metrics for archival tissue submissions',
      'Specify reference control comparison criteria on requisition paperwork',
    ],
    sampleOrModality: 'High-Depth Ribodepleted / Poly-A Transcriptome NGS',
    reportTat: '3–5 Weeks',
    clinicalNote:
      'Broader pathway- and expression-focused sibling to targeted clinical RNA-seq; discuss with molecular pathology to verify exact clinical vs translational reporting format.',
    snomedOrLoincCode: { system: 'LOINC', code: '94077-5', label: 'Transcriptome expression panel' },
    faqs: [
      {
        question: 'How is transcriptome sequencing distinct from DNA sequencing?',
        answer: 'DNA represents your static blueprint across every cell; the transcriptome reveals which genes are actually switched on, silenced, or spliced differently in a specific tissue.',
      },
      {
        question: 'What quality metric checks RNA sample integrity?',
        answer: 'Labs measure RIN (RNA Integrity Number) or DV200 percentage on FFPE samples to verify transcripts are intact enough for dependable quantification.',
      },
      {
        question: 'Can transcriptome testing be done on archival FFPE blocks?',
        answer: 'Yes, using specialized FFPE-compatible library capture protocols when DV200 fragment length passes quality control thresholds.',
      },
      {
        question: 'Does this cover non-coding RNAs?',
        answer: 'Ribodepleted workflows capture both coding mRNAs and key long non-coding RNAs (lncRNAs); poly-A capture prioritizes mature protein-coding transcripts.',
      },
    ],
  },
  {
    slug: 'exome-plus-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Exome Plus Sequencing',
    metaTitle: 'Exome Plus Sequencing (WES + mtDNA + CNV) | Henotic',
    metaDescription:
      'Enhanced Exome Plus combining 100× protein-coding WES with selected deep intronic loci, mitochondrial genome (mtDNA) & exon-level CNV calling.',
    h1: 'Exome Plus Sequencing (Enhanced WES + Intronic + mtDNA)',
    tagline: 'Bridge between standard WES and full WGS with enhanced coverage.',
    quickAnswer:
      'Exome Plus expands standard Whole Exome Sequencing by adding boosted probe capture for clinically validated deep-intronic/regulatory disease mutations, complete mitochondrial genome (mtDNA) sequencing, and high-resolution CNV/deletion analysis — delivering greater yield than standard WES at lower cost than 30× Whole Genome Sequencing.',
    clinicalIndications: [
      'Suspected rare metabolic or neurological disorders needing simultaneous mtDNA check',
      'Disorders with well-known deep-intronic pathogenic founder mutations',
      'Cost-conscious alternative when upgrading beyond basic clinical exome',
      'Single-test workup covering nuclear SNVs, CNVs, and mitochondrial variants',
    ],
    preparationSteps: [
      'No fasting required — 4 mL EDTA blood draw via home or clinic visit',
      'Include HPO phenotype notes, serum lactate/CK, and family history',
      'Sign informed consent documenting secondary finding preferences',
    ],
    sampleOrModality: '4 mL EDTA Blood · Boosted WES + mtDNA + CNV Capture',
    reportTat: '3–4 Weeks (ACMG Report)',
    clinicalNote:
      'Ideal middle tier bridging standard WES and full WGS — adds key deep-intronic variants and complete mtDNA coverage without full 3B-bp WGS pricing.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '721972003', label: 'Whole exome plus sequencing' },
    faqs: [
      {
        question: 'What extras does Exome Plus cover over standard WES?',
        answer: 'It augments protein-coding exons with high-priority known non-coding/intronic hotspots, full 16.6 kb mitochondrial DNA, and bioinformatic exon-level CNV detection.',
      },
      {
        question: 'Is Exome Plus equal to full Whole Genome Sequencing?',
        answer: 'No — WGS still uniquely reads ~98% non-coding DNA and balanced structural breakpoints; Exome Plus captures the highest-yield known clinical extras economically.',
      },
      {
        question: 'Can parental samples be paired for Trio Exome Plus?',
        answer: 'Yes. Trio analysis accelerates discovery of de novo mutations and confirms whether recessive hits come from separate parents.',
      },
      {
        question: 'How reliable is mitochondrial heteroplasmy detection in blood?',
        answer: 'High-depth mtDNA capture detects heteroplasmy sensitively in blood; note that certain tissue-restricted mitochondrial disorders may occasionally require urine or muscle DNA.',
      },
    ],
  },
  {
    slug: 'mitochondrial-genome-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Mitochondrial Genome Sequencing',
    metaTitle: 'Mitochondrial DNA (mtDNA) Genome Sequencing | Henotic',
    metaDescription:
      'Ultra-deep 16.6 kb mitochondrial genome sequencing detecting maternal mutations, deletions & low-level heteroplasmy for MELAS, LHON & myopathies.',
    h1: 'Mitochondrial Genome (mtDNA) Sequencing',
    tagline: 'Ultra-deep maternally inherited mtDNA mutation & heteroplasmy test.',
    quickAnswer:
      'Mitochondrial genome sequencing reads the entire 16,569-bp circular mitochondrial DNA at ultra-high depth (>1,000×) to detect point mutations, large single/multiple deletions, and low-level heteroplasmy (mixed normal and mutant mtDNA). It evaluates maternally inherited energy disorders like MELAS, MERRF, LHON optic neuropathy, and unexplained muscle weakness.',
    clinicalIndications: [
      'Suspected MELAS, MERRF, Leigh syndrome, Kearns-Sayre, or LHON vision loss',
      'Maternally inherited diabetes + sensorineural deafness (MIDD) family traits',
      'Persistently elevated serum lactate with multi-system muscle/neuro fatigue',
      'Unexplained cardiomyopathy or ptosis with ragged-red fibers on biopsy',
    ],
    preparationSteps: [
      'Verify ideal specimen type (EDTA blood, urine epithelial pellet, or muscle)',
      'Attach maternal family history, serum lactate, MRI brain, and muscle findings',
      'Complete signed genomic consent before sample dispatch',
    ],
    sampleOrModality: 'Ultra-Deep Complete mtDNA NGS (>1,000× Depth)',
    reportTat: '2–3 Weeks',
    clinicalNote:
      'Unlike nuclear genes tested by standard panels, mitochondrial disorders follow maternal inheritance and depend heavily on heteroplasmy percentage across tissues.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '735011002', label: 'Mitochondrial DNA sequencing' },
    faqs: [
      {
        question: 'What is heteroplasmy in mitochondrial testing?',
        answer: 'Cells carry hundreds of mitochondria. Heteroplasmy is the percentage carrying a mutation — higher loads typically produce more noticeable symptoms.',
      },
      {
        question: 'Why might a doctor suggest urine sediment or muscle instead of blood?',
        answer: 'Blood cells rapidly filter out certain mutant mtDNA over age (especially in MELAS), so urine sediment or muscle biopsy preserves higher detectable mutation loads.',
      },
      {
        question: 'Can fathers pass mitochondrial DNA mutations to children?',
        answer: 'No — mitochondrial DNA is transmitted almost exclusively from the mother to all children (nuclear-encoded mitochondrial genes follow standard inheritance).',
      },
      {
        question: 'Does this test cover nuclear genes linked to mitochondrial disease?',
        answer: 'No — this assay reads solely circular mtDNA. Pair with Exome Plus or a nuclear mitochondrial gene panel when inheritance is unclear.',
      },
    ],
  },
  {
    slug: 'long-read-genome-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Long-Read Genome Sequencing',
    metaTitle: 'Long-Read Genome Sequencing (SV & Repeats) | Henotic',
    metaDescription:
      'Advanced long-read DNA sequencing resolving complex structural variants, repeat expansions, phased haplotypes & dark genes missed by short reads.',
    h1: 'Long-Read Genome Sequencing (Structural & Repeat Resolution)',
    tagline: 'Multi-kilobase reads cracking complex SVs, repeats & methylation.',
    quickAnswer:
      'Long-read sequencing reads continuous stretches of 10,000–100,000+ DNA bases rather than short 150-bp fragments. It effortlessly resolves complex balanced rearrangements, tandem repeat expansions (neurologic ataxias, myotonic dystrophy), highly homologous "dark" pseudogenes, allele phasing without parents, and native DNA methylation patterns invisible to conventional short-read NGS.',
    clinicalIndications: [
      'Unresolved rare disease remaining negative after short-read WES and WGS',
      'Suspected complex structural rearrangements, inversions, or repeat expansions',
      'Accurate haplotype phasing when biological parents are unavailable for Trio',
      'Resolving homologous "dark" genes (e.g., SMN1/2, CYP2D6, PKD1) cleanly',
    ],
    preparationSteps: [
      'Requires fresh high-molecular-weight (HMW) EDTA blood kept intact (no freezing)',
      'Attach prior short-read WGS/WES reports highlighting candidate regions',
      'Schedule pre-test molecular review to confirm assay suitability & TAT',
    ],
    sampleOrModality: 'Fresh HMW EDTA Blood · Long-Read Sequencing',
    reportTat: '4–6 Weeks',
    clinicalNote:
      'Frontier precision assay reserved for challenging structural, repetitive, or dark-genome questions beyond conventional short-read NGS.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '1156433003', label: 'Long-read genome sequencing' },
    faqs: [
      {
        question: 'Why do short-read NGS tests struggle with repeat expansions?',
        answer: 'Short 150-bp reads cannot span across long repetitive tracts of hundreds or thousands of bases, making accurate copy counting impossible without long reads.',
      },
      {
        question: 'Can long-read sequencing phase variants without testing parents?',
        answer: 'Yes — single ultra-long DNA molecules span neighboring variants simultaneously, proving whether two mutations lie on the same or opposite chromosome copies.',
      },
      {
        question: 'Why can archival fragmented DNA not be used?',
        answer: 'Long-read accuracy depends on preserving ultra-long intact DNA strands; severely degraded or FFPE DNA breaks into short pieces unsuitable for multi-kb reads.',
      },
      {
        question: 'Does long-read sequencing detect DNA methylation too?',
        answer: 'Yes — native long-read chemistry directly reads epigenetic 5mC methylation signatures alongside base sequence in a single run.',
      },
    ],
  },
  {
    slug: 'copy-number-variation-analysis',
    category: 'genomic-sequencing',
    displayName: 'Copy Number Variation (CNV) Analysis',
    metaTitle: 'CNV Analysis Test (Deletions & Duplications) | Henotic',
    metaDescription:
      'Detect submicroscopic chromosomal deletions, duplications & exon-level dosage changes via NGS/CMA CNV analysis for rare disease & prenatal care.',
    h1: 'Copy Number Variation (CNV) Analysis',
    tagline: 'Identifying missing or duplicated DNA segments across chromosomes.',
    quickAnswer:
      'Copy Number Variation (CNV) analysis checks whether cells carry extra (duplicated) or missing (deleted) segments of DNA — ranging from single exons up to multi-megabase chromosomal bands invisible under a standard microscope. Clinicians use CNV profiling to diagnose microdeletion syndromes, congenital anomalies, autism spectrum conditions, and hereditary exon-loss disorders.',
    clinicalIndications: [
      'Suspected microdeletion/microduplication syndromes (e.g., 22q11.2, Williams)',
      'Screening exon-level dosage mutations (e.g., DMD, SMA, BRCA exon loss)',
      'Unexplained pediatric developmental delay or congenital heart/organ defects',
      'Supplementing point-mutation gene panels when initial SNV search is negative',
    ],
    preparationSteps: [
      '4 mL EDTA blood (or amniotic fluid/CVS for prenatal cases) — no fasting',
      'Attach prior karyotype, FISH, or ultrasound anomaly summary if available',
      'Complete signed consent detailing variant classification criteria',
    ],
    sampleOrModality: 'Genome-Wide / Targeted Dosage CNV Assay (NGS/Array)',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Focuses exclusively on DNA dosage gains and losses — does NOT detect single-letter point mutations or balanced translocations with zero net DNA loss.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '722266006', label: 'Copy number variation analysis' },
    faqs: [
      {
        question: 'Can CNV analysis detect balanced translocations?',
        answer: 'No. Balanced rearrangements shuffle chromosome pieces without adding or losing net DNA, so standard G-banded karyotyping is required to spot them.',
      },
      {
        question: 'How is CNV analysis different from Chromosomal Microarray?',
        answer: 'Microarray is the most common technology used to run whole-genome CNV analysis; NGS read-depth algorithms also extract CNVs down to single-exon resolution.',
      },
      {
        question: 'What if a CNV of uncertain significance is found?',
        answer: 'Testing both parents (parental inheritance check) quickly shows whether the same CNV exists harmlessly in a healthy parent or occurred freshly de novo.',
      },
      {
        question: 'Is CNV testing safe during pregnancy via invasive sampling?',
        answer: 'Analysis runs safely on amniotic fluid or CVS collected by your fetal medicine specialist — the lab test itself poses zero added risk.',
      },
    ],
  },
  {
    slug: 'chromosomal-microarray',
    category: 'genomic-sequencing',
    displayName: 'Chromosomal Microarray (CMA)',
    metaTitle: 'Chromosomal Microarray (CMA) Test & Report | Henotic',
    metaDescription:
      'High-resolution Chromosomal Microarray (CMA) detects submicroscopic deletions, duplications & LOH for autism, developmental delay & prenatal workups.',
    h1: 'Chromosomal Microarray (CMA / Molecular Karyotype)',
    tagline: 'Ultra-high-resolution CNV & loss-of-heterozygosity genome scan.',
    quickAnswer:
      'Chromosomal Microarray (CMA) scans all 23 chromosome pairs at 100× finer resolution than conventional karyotyping, detecting tiny submicroscopic microdeletions, microduplications, and absence of heterozygosity (AOH/UPD/consanguinity markers). It is the recommended first-tier genetic test for autism spectrum evaluations, pediatric developmental delay, and abnormal prenatal ultrasound findings.',
    clinicalIndications: [
      'First-tier test for autism spectrum disorder, global delay, or intellectual disability',
      'Prenatal structural ultrasound anomalies (NT thickening, cardiac, CNS defects)',
      'Evaluating products of conception (POC) following recurrent pregnancy loss',
      'Dysmorphic features or multiple congenital anomalies with normal karyotype',
    ],
    preparationSteps: [
      '4 mL EDTA blood (no fasting) or sterile prenatal AF/CVS/POC tissue',
      'Include ultrasound anomaly findings, maternal age, and consanguinity history',
      'Mandatory signed consent for prenatal or constitutional array analysis',
    ],
    sampleOrModality: 'High-Density SNP + Oligo Chromosomal Microarray',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Higher yield than conventional karyotype for submicroscopic CNVs; does NOT detect balanced translocations or single-base gene mutations.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '449398004', label: 'Chromosomal microarray analysis' },
    faqs: [
      {
        question: 'Why do pediatricians prefer CMA over standard karyotyping?',
        answer: 'Standard karyotype only sees huge chromosome chunks (~5–10 Mb). CMA catches submicroscopic changes (~50–100 kb), boosting diagnostic yield from ~3% to ~15–20%.',
      },
      {
        question: 'What does AOH / Loss of Heterozygosity on a CMA report mean?',
        answer: 'Long stretches of identical markers can point to uniparental disomy (UPD) or shared ancestral inheritance, prompting targeted recessive-gene or imprinting review.',
      },
      {
        question: 'Can CMA replace Whole Exome Sequencing?',
        answer: 'No — CMA finds missing/extra chunks (CNVs), while WES finds single-letter spelling errors (SNVs). In complex pediatric or prenatal cases, doctors frequently order both.',
      },
      {
        question: 'Is CMA useful on pregnancy loss tissue (POC)?',
        answer: 'Yes — unlike live-cell karyotyping, CMA does not require tissue cells to grow in culture, dramatically cutting failed-test rates.',
      },
    ],
  },
  {
    slug: 'whole-transcriptome-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Whole Transcriptome Sequencing (WTS)',
    metaTitle: 'Whole Transcriptome Sequencing (WTS) | Henotic',
    metaDescription:
      'Comprehensive coding + non-coding Whole Transcriptome Sequencing uncovering tumor fusions, splice aberrations & expression signatures from PAXgene/FFPE.',
    h1: 'Whole Transcriptome Sequencing (WTS)',
    tagline: 'Unbiased total-RNA discovery capturing fusions, coding & non-coding RNA.',
    quickAnswer:
      'Whole Transcriptome Sequencing (WTS) performs unbiased total-RNA sequencing across coding mRNAs and regulatory non-coding RNAs without restricting capture to pre-chosen gene panels. In precision oncology and rare unsolved genetics, WTS discovers novel oncogenic gene fusions, aberrant splicing, expressed somatic mutations, and broad transcriptional pathway shifts in one assay.',
    clinicalIndications: [
      'Solid tumors or leukemias seeking unbiased discovery of novel gene fusions',
      'Comprehensive profiling alongside DNA tumor sequencing in advanced cancers',
      'Rare unsolved diseases requiring broad non-coding and mRNA outlier detection',
      'Biomarker signature discovery in clinical oncology and research cohorts',
    ],
    preparationSteps: [
      'Submit validated PAXgene RNA blood or FFPE tumor block passing DV200 QC',
      'Avoid formalin over-fixation or prolonged room-temp delays before preservation',
      'Pair with matched pathology IHC/histology report for clinical context',
    ],
    sampleOrModality: 'Total-RNA Library Capture · Whole Transcriptome NGS',
    reportTat: '3–5 Weeks',
    clinicalNote:
      'Complements Whole Genome/Exome DNA panels by exposing dynamic gene expression and rare fusion partners invisible on static DNA tests.',
    snomedOrLoincCode: { system: 'LOINC', code: '94077-5', label: 'Whole transcriptome sequencing panel' },
    faqs: [
      {
        question: 'How does WTS differ from targeted RNA fusion panels?',
        answer: 'Targeted RNA panels look only for pre-listed known fusion partners. WTS reads the entire expressed transcriptome, uncovering brand-new fusion partners and expression shifts.',
      },
      {
        question: 'Does WTS work on low-cellularity biopsies?',
        answer: 'Pathology review confirms adequate tumor percentage and intact RNA fragment size (DV200) before library preparation begins.',
      },
      {
        question: 'Can WTS measure immune checkpoint expression like PD-L1 mRNA?',
        answer: 'Yes — quantitative RNA expression data complements (though does not strictly replace) validated IHC protein staining scores.',
      },
      {
        question: 'What report format is provided?',
        answer: 'Clinicians receive curated fusion findings, splice alterations, outlier expression highlights, and quality metrics aligned to tumor/disease context.',
      },
    ],
  },
  {
    slug: 'cell-free-dna-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Cell-Free DNA (cfDNA) Sequencing',
    metaTitle: 'Cell-Free DNA (cfDNA) Sequencing Test | Henotic',
    metaDescription:
      'Minimally invasive cell-free DNA (cfDNA) plasma sequencing analyzing circulating DNA fragments for oncology, fetal screening & transplant insights.',
    h1: 'Cell-Free DNA (cfDNA) Plasma Sequencing',
    tagline: 'Ultra-sensitive NGS on circulating DNA fragments from a blood draw.',
    quickAnswer:
      'Cell-free DNA (cfDNA) sequencing extracts tiny fragmented DNA pieces floating freely inside blood plasma — originating from healthy turnover, solid tumors (ctDNA), or the placenta during pregnancy. Using unique molecular identifiers (UMIs) and specialized Streck stabilizing tubes, cfDNA sequencing enables minimally invasive genomic insights without tissue biopsy.',
    clinicalIndications: [
      'Molecular profiling when tumor tissue is scarce, inaccessible, or unsafe to biopsy',
      'Non-invasive genomic fragment research and serial biomarker tracking',
      'Complementing targeted liquid biopsy oncology workflows for resistance clones',
      'Specialized circulating DNA assays prescribed by oncologists or fetal experts',
    ],
    preparationSteps: [
      'Requires dedicated ambient Streck cfDNA blood collection tubes (do NOT shake hard)',
      'No fasting needed — 24/7 doorstep pickup available in supported zones',
      'Note recent chemo, immunotherapy, or biopsy dates on requisition form',
    ],
    sampleOrModality: '2×10 mL Streck Stabilized Plasma · UMI cfDNA NGS',
    reportTat: '7–14 Working Days',
    clinicalNote:
      'For dedicated cancer ctDNA therapy selection (EGFR/ALK/KRAS/TMB/MSI), see our dedicated Liquid Biopsy NGS silo; for pregnancy Down syndrome screening, see NIPT.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734937009', label: 'Cell-free DNA sequencing' },
    faqs: [
      {
        question: 'Why must cfDNA use Streck tubes instead of plain EDTA?',
        answer: 'Plain white blood cells burst after a few hours, flooding plasma with normal DNA that dilutes rare cfDNA signals. Streck stabilizers prevent cell lysis for days at room temperature.',
      },
      {
        question: 'How does cfDNA relate to ctDNA?',
        answer: 'cfDNA includes ALL floating plasma DNA fragments; ctDNA (circulating tumor DNA) is the tiny cancer-derived fraction analyzed in oncology liquid biopsies.',
      },
      {
        question: 'Can a negative cfDNA test happen even when disease exists?',
        answer: 'Yes — low-shedding tumors release very small ctDNA amounts below detection limits. Doctors correlate negative plasma results with tissue biopsy when needed.',
      },
      {
        question: 'Is fasting needed prior to a cfDNA blood draw?',
        answer: 'No fasting is needed; stay well hydrated so venous collection is smooth and rapid.',
      },
    ],
  },
  {
    slug: 'somatic-tumor-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Somatic Tumor Sequencing',
    metaTitle: 'Somatic Tumor Sequencing (Tissue NGS Panel) | Henotic',
    metaDescription:
      'Comprehensive FFPE somatic tumor NGS detecting actionable EGFR, KRAS, BRAF, BRCA, HER2, MSI & TMB biomarkers to guide precision cancer therapy.',
    h1: 'Somatic Tumor Sequencing (Comprehensive Tissue NGS)',
    tagline: 'Actionable cancer-driver profiling on biopsy FFPE blocks & tissue.',
    quickAnswer:
      'Somatic tumor sequencing analyzes DNA (and optional RNA) extracted directly from a patient’s tumor biopsy FFPE block to identify acquired mutations driving cancer growth — including EGFR, ALK, ROS1, KRAS, BRAF, PIK3CA, BRCA, TMB, and MSI status. Oncologists rely on somatic profiling to match FDA/ESMO-approved targeted therapies and immunotherapies accurately.',
    clinicalIndications: [
      'Stage III/IV lung, breast, colon, ovarian, prostate, or rare solid tumor profiling',
      'Identifying targeted drug resistance mutations upon cancer progression',
      'Assessing microsatellite instability (MSI) and tumor mutational burden (TMB)',
      'Guiding clinical trial eligibility across refractory malignancies',
    ],
    preparationSteps: [
      'Submit H&E slide + formalin-fixed paraffin-embedded (FFPE) tumor block',
      'Include original histopathology report specifying diagnosis and tumor site',
      'Ensure sample stays protected from excessive heat during courier transfer',
    ],
    sampleOrModality: 'FFPE Tumor Block · Comprehensive Somatic NGS',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Strictly analyzes acquired tumor mutations — does NOT replace germline blood testing when assessing inherited family cancer predisposition.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '722264009', label: 'Somatic tumor genome sequencing' },
    faqs: [
      {
        question: 'Should somatic tumor testing replace germline blood testing?',
        answer: 'No. Somatic tests reveal mutations inside the tumor to pick therapy, though some may hint at inherited risk requiring confirmatory normal-blood germline testing.',
      },
      {
        question: 'How old can an FFPE biopsy block be?',
        answer: 'Blocks under 2–3 years old generally yield highest DNA quality; older blocks can be attempted after pathology checks DNA integrity and tumor cellularity.',
      },
      {
        question: 'What is Tumor Mutational Burden (TMB)?',
        answer: 'TMB counts mutations per megabase of tumor DNA. High-TMB cancers often display more neoantigens and respond better to immune checkpoint inhibitors.',
      },
      {
        question: 'What if tissue block quantity is too small for sequencing?',
        answer: 'Oncologists typically switch to plasma ctDNA Liquid Biopsy NGS to profile actionable drivers safely without repeating an invasive biopsy.',
      },
    ],
  },
  {
    slug: 'germline-sequencing',
    category: 'genomic-sequencing',
    displayName: 'Germline DNA Sequencing',
    metaTitle: 'Germline Sequencing (Inherited Risk Test) | Henotic',
    metaDescription:
      'Blood-based germline DNA sequencing screening inherited BRCA, Lynch, cardiac & rare-disease predisposition mutations affecting you and your family.',
    h1: 'Germline Sequencing (Inherited Genetic Predisposition)',
    tagline: 'Normal-blood DNA test identifying heritable cancer & disease risks.',
    quickAnswer:
      'Germline sequencing analyzes DNA from normal white blood cells (or saliva) to identify inherited mutations present from conception in every body cell. Unlike somatic tumor testing, germline results reveal hereditary cancer syndromes (BRCA1/2, Lynch, Li-Fraumeni), inherited cardiac conditions, and carrier risks — enabling tailored screening and cascade testing for biological relatives.',
    clinicalIndications: [
      'Personal or family history of early-onset breast, ovarian, colon, or prostate cancer',
      'Confirming whether a tumor-found BRCA/MMR mutation is inherited vs acquired',
      'Cascade testing of first-degree relatives after a known family mutation',
      'Evaluating heritable cardiomyopathies, arrhythmias, or metabolic syndromes',
    ],
    preparationSteps: [
      'No fasting required — routine 4 mL EDTA venous blood sample',
      'Gather 3-generation family medical history (ages and cancer/cardiac diagnoses)',
      'Recommended pre-test counseling + signed informed consent',
    ],
    sampleOrModality: '4 mL EDTA Blood · Constitutional Germline NGS',
    reportTat: '2–3 Weeks (ACMG Report)',
    clinicalNote:
      'Distinct from somatic tumor sequencing: germline testing identifies lifelong inherited risk passed across generations, even in completely healthy individuals.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '721971005', label: 'Germline DNA sequencing' },
    faqs: [
      {
        question: 'If my parent carries a germline BRCA mutation, what is my chance?',
        answer: 'Most autosomal-dominant hereditary cancer genes carry a 50% inheritance chance for each child — targeted site-specific cascade testing answers this rapidly and accurately.',
      },
      {
        question: 'Does a positive germline test mean I definitely have cancer?',
        answer: 'No. It means elevated lifetime risk, allowing proactive earlier MRI/colonoscopy screening, preventive options, and targeted monitoring long before disease appears.',
      },
      {
        question: 'Does chemotherapy or blood transfusion affect germline results?',
        answer: 'Recent allogeneic blood transfusion or bone marrow transplant can interfere with blood DNA — buccal swab or skin fibroblast samples are used in those special cases.',
      },
      {
        question: 'Is patient genetic data kept private?',
        answer: 'Yes. Genomic records are handled strictly under confidential medical privacy controls and released only to authorized patients/ordering physicians.',
      },
    ],
  },

  // ─────────────────────────────── MICROBIOME TESTING (8) ───────────────────────────────
  {
    slug: 'gut-microbiome-test',
    category: 'microbiome-testing',
    displayName: 'Gut Microbiome Test',
    metaTitle: 'Gut Microbiome Test (Home Stool DNA Kit) | Henotic',
    metaDescription:
      'At-home stabilized gut microbiome DNA test measuring bacterial diversity, beneficial taxa, dysbiosis score & personalized fiber insights. Fast NGS report.',
    h1: 'Gut Microbiome DNA Test (Home Stabilized Collection)',
    tagline: 'Ecosystem diversity, beneficial bacteria & dysbiosis baseline report.',
    quickAnswer:
      'A gut microbiome test sequences microbial DNA extracted from a small stabilized stool sample collected comfortably at home. It maps alpha/beta diversity, core beneficial bacteria (such as Bifidobacterium and Faecalibacterium), opportunistic shifts, and Firmicutes/Bacteroidetes balance — delivering actionable insights into digestive health, fiber gaps, and post-antibiotic recovery.',
    clinicalIndications: [
      'Chronic bloating, irregular bowel habits, gas, or food-sensitivity discomfort',
      'Tracking recovery of gut diversity following prolonged oral antibiotic courses',
      'Preventive wellness & personalized high-fiber dietary planning baseline',
      'Monitoring digestive shifts over 4–6 months of targeted nutrition changes',
    ],
    preparationSteps: [
      'Wait 2–4 weeks after completing oral antibiotics for an accurate baseline',
      'Pause optional OTC probiotics 3–5 days prior if tracking native baseline',
      'Mix pea-sized sample gently in the stabilizing buffer tube (no freezer needed)',
    ],
    sampleOrModality: 'Home Stabilized Stool Tube · NGS Microbiome Profile',
    reportTat: '10–21 Days (Assay-Dependent)',
    clinicalNote:
      'Measures ecosystem diversity rather than acute infection — for fever, bloody stools, or sudden diarrhea, choose routine stool microscopy/culture/PCR.',
    snomedOrLoincCode: { system: 'LOINC', code: '94081-7', label: 'Gastrointestinal microbiome DNA panel' },
    faqs: [
      {
        question: 'Does the home microbiome sample need ice packs or refrigeration?',
        answer: 'No. The included nucleic-acid stabilizing liquid keeps bacterial DNA ratios locked safely at room temperature during courier transit.',
      },
      {
        question: 'Can a microbiome test diagnose ulcers or colon cancer?',
        answer: 'No. It evaluates microbial balance only. Red-flag symptoms like bleeding, anemia, or unexplained weight loss always require physician evaluation and endoscopy.',
      },
      {
        question: 'Will my Indian vegetarian or spicy diet skew results?',
        answer: 'High-fiber vegetarian diets actually support richer beneficial SCFA producers; interpret scores relative to your everyday diet and symptom context.',
      },
      {
        question: 'How soon should I retest after changing diet?',
        answer: 'Allow 4–6 months of consistent fiber, fermented food, and lifestyle habits before repeating to observe lasting microbial shifts.',
      },
    ],
  },
  {
    slug: 'gut-health-test',
    category: 'microbiome-testing',
    displayName: 'Gut Health Test',
    metaTitle: 'Gut Health Test: Microbiome + Digestive Check | Henotic',
    metaDescription:
      'Holistic gut health testing combining digestive wellness markers with stool microbiome profiling for chronic bloating, fatigue & metabolic balance.',
    h1: 'Comprehensive Gut Health Assessment',
    tagline: 'Holistic digestive balance combining microbiome & optional gut markers.',
    quickAnswer:
      'A gut health test looks at overall digestive resilience — pairing non-invasive microbiome composition analysis with physician-recommended stool markers (such as fecal calprotectin, occult blood, or H. pylori where symptoms warrant). Designed for adults navigating recurring bloating, brain fog, or irregular digestion, it guides practical dietary and clinical next steps.',
    clinicalIndications: [
      'Recurring sluggish digestion, post-meal heaviness, or erratic bowel frequency',
      'Evaluating gut inflammation vs functional bloating alongside calprotectin',
      'Exploring metabolic wellness, glycemic stability, and energy optimization',
      'Baseline check before starting structured gut-restoration nutrition plans',
    ],
    preparationSteps: [
      'Follow kit instructions separating dry/fresh stool if calprotectin is paired',
      'Avoid NSAID painkillers briefly if occult blood testing is added (doctor advised)',
      'Pause optional prebiotic/probiotic gummies 3–5 days before collection',
    ],
    sampleOrModality: 'Microbiome DNA ± Clinical Stool Biomarkers',
    reportTat: 'Same-Day Clinical Markers / 2–3 Wks DNA',
    clinicalNote:
      'Broader wellness framing combining optional inflammatory/routine stool markers with ecosystem profiling — distinct from pure 16S or shotgun DNA sequencing.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '390878005', label: 'Digestive tract function assessment' },
    faqs: [
      {
        question: 'Should I add fecal calprotectin to my gut health test?',
        answer: 'Yes, if you have persistent diarrhea, cramping, or family history of IBD — calprotectin distinguishes inflammatory bowel disease from functional IBS cleanly.',
      },
      {
        question: 'Is fasting needed for stool gut health tests?',
        answer: 'No fasting is required. Collect at your normal morning bowel movement using the hygienic sterile scoop provided.',
      },
      {
        question: 'Can stress really change my gut health test results?',
        answer: 'Yes. Via the gut-brain axis, chronic stress, poor sleep, and travel shift gut motility and microbial balance measurably.',
      },
      {
        question: 'Can children take a gut health assessment?',
        answer: 'Yes, non-invasive stool tests are safe for children; consult your pediatrician to interpret results appropriately for age.',
      },
    ],
  },
  {
    slug: 'stool-microbiome-analysis',
    category: 'microbiome-testing',
    displayName: 'Stool Microbiome Analysis',
    metaTitle: 'Stool Microbiome Analysis (Lab QC Report) | Henotic',
    metaDescription:
      'Laboratory-grade stool microbiome analysis quantifying Firmicutes/Bacteroidetes ratio, alpha diversity & key SCFA-producing taxa with ambient pickup.',
    h1: 'Stool Microbiome Taxonomic Analysis',
    tagline: 'Quantitative abundance charting of key beneficial & opportunistic taxa.',
    quickAnswer:
      'Stool microbiome analysis extracts total microbial DNA from a homogenized stabilized stool specimen to compute quantitative taxonomic abundance tables, Shannon/Simpson alpha diversity indices, Firmicutes-to-Bacteroidetes ratio, and representation of key beneficial short-chain fatty acid (SCFA) genera. Reports help physicians and dietitians track measurable ecosystem balance over time.',
    clinicalIndications: [
      'Quantifying post-travel or post-gastroenteritis microbial diversity shifts',
      'Objective numeric tracking before and after prebiotic/dietary therapy',
      'Evaluating gut flora composition in metabolic or dermatological wellness care',
      'Structured taxonomic documentation requested by functional medicine clinicians',
    ],
    preparationSteps: [
      'Collect mid-portion avoiding toilet water, urine, or tissue paper contact',
      'Label collection date and time clearly on the barcoded stabilizing tube',
      'Return sample via scheduled doorstep pickup within 48 hours of collection',
    ],
    sampleOrModality: 'Stabilized Stool Extraction · Taxonomic NGS Report',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Focuses on quantitative taxonomic diversity charts (Shannon index, F/B ratio) — does not test ova, cysts, parasites, or blood like a routine stool R/M.',
    snomedOrLoincCode: { system: 'LOINC', code: '94081-7', label: 'Stool microbiome taxonomic analysis' },
    faqs: [
      {
        question: 'What is the Shannon Alpha Diversity Index?',
        answer: 'Shannon index reflects both how many different bacterial species live in your gut and how evenly balanced they are — higher values generally signal stronger ecosystem resilience.',
      },
      {
        question: 'Does a small stool swab represent the whole bowel?',
        answer: 'Yes, taking small scoops from two or three parts of the stool and mixing thoroughly inside the stabilizing liquid provides a uniform representative DNA profile.',
      },
      {
        question: 'What is the difference between routine stool test and microbiome analysis?',
        answer: 'Routine stool checks microscopy for pus cells, worms, RBCs, and occult blood. Microbiome analysis reads bacterial DNA sequences to measure hundreds of commensal species.',
      },
      {
        question: 'Will moisture or toilet cleaner affect the DNA sample?',
        answer: 'Yes — always use the supplied paper catcher sheet so toilet water or chemical bowl cleaners never contaminate the stool sample.',
      },
    ],
  },
  {
    slug: '16s-rrna-sequencing',
    category: 'microbiome-testing',
    displayName: '16S rRNA Sequencing',
    metaTitle: '16S rRNA Sequencing (Gut Bacteria Test) | Henotic',
    metaDescription:
      'Cost-effective 16S rRNA (V3–V4) amplicon sequencing profiling bacterial genera, diversity scores & gut balance from an ambient home stool kit.',
    h1: '16S rRNA Gene Sequencing (V3–V4 Amplicon Profiling)',
    tagline: 'Affordable genus-level bacterial diversity & baseline dysbiosis NGS.',
    quickAnswer:
      '16S rRNA sequencing amplifies and reads the conserved V3–V4 hypervariable region of bacterial ribosomal RNA genes to identify hundreds of gut bacterial families and genera accurately at a lower price point than shotgun metagenomics. It is ideal for baseline gut diversity checks, Firmicutes/Bacteroidetes tracking, and periodic dietary wellness follow-ups.',
    clinicalIndications: [
      'Cost-effective first-time baseline profiling of bacterial gut diversity',
      'Serial re-testing every 4–6 months after fiber or probiotic adjustments',
      'Academic, corporate wellness, or nutrition-guided microbiome tracking',
      'Identifying depleted beneficial genera (e.g., Akkermansia, Bifidobacterium)',
    ],
    preparationSteps: [
      'Wait 2–4 weeks post-antibiotics before sampling for typical flora recovery',
      'Skip optional probiotic pills for 3–5 days beforehand',
      'Seal stabilizing cap tightly and invert 10 times to suspend DNA evenly',
    ],
    sampleOrModality: 'Home Stabilized Stool · 16S rRNA V3–V4 Amplicon NGS',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Covers bacteria & archaea at genus level ONLY — upgrade to Shotgun Metagenomics if you need strain resolution, fungi/viruses, or direct SCFA/resistance genes.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734938004', label: '16S rRNA gene sequencing' },
    faqs: [
      {
        question: 'Can 16S rRNA detect gut fungi like Candida or viruses?',
        answer: 'No. Fungi and viruses lack the bacterial 16S ribosomal gene, so shotgun metagenomics or targeted fungal assays are required to detect them.',
      },
      {
        question: 'Why target the V3–V4 region specifically?',
        answer: 'The V3–V4 region balances read length and sequence variability cleanly on clinical NGS platforms, delivering reliable genus-level classification.',
      },
      {
        question: 'Is 16S rRNA accurate enough for longitudinal diet tracking?',
        answer: 'Yes — repeating 16S profiling on the same protocol cleanly measures shifts in diversity and beneficial genera over months of dietary change.',
      },
      {
        question: 'Why is 16S rRNA less expensive than shotgun metagenomics?',
        answer: 'It sequences only one small bacterial marker gene rather than gigabases of total DNA, drastically lowering sequencing and compute overhead.',
      },
    ],
  },
  {
    slug: 'metagenomic-sequencing',
    category: 'microbiome-testing',
    displayName: 'Shotgun Metagenomic Sequencing',
    metaTitle: 'Shotgun Metagenomic Microbiome Sequencing | Henotic',
    metaDescription:
      'Deep shotgun metagenomic sequencing resolving bacterial species, strains, fungi, viruses, butyrate/SCFA pathways & antibiotic resistance genes.',
    h1: 'Shotgun Metagenomic Gut Sequencing',
    tagline: 'Species/strain resolution + fungi, virome & direct functional pathways.',
    quickAnswer:
      'Shotgun metagenomic sequencing reads ALL microbial DNA inside the stool sample without marker-gene bias — delivering exact species and strain-level resolution across bacteria, archaea, fungi (mycobiome), and viruses, PLUS direct measurement of metabolic genes producing butyrate, short-chain fatty acids, vitamins, and antimicrobial resistance (AMR) determinants.',
    clinicalIndications: [
      'Complex persistent IBS or chronic digestive imbalance seeking deepest insight',
      'Mapping both bacterial species AND fungal/yeast balance simultaneously',
      'Directly measuring butyrate, propionate, vitamin synthesis, and AMR genes',
      'Clinician-requested comprehensive microbiome baseline after prior 16S testing',
    ],
    preparationSteps: [
      'Maintain typical everyday diet during the week prior for representative sampling',
      'Wait 3–4 weeks after oral antibiotics or colonoscopy bowel preparation',
      'Use supplied room-temperature stabilizing tube avoiding water contamination',
    ],
    sampleOrModality: 'Home Stabilized Stool · Whole-Metagenome Shotgun NGS',
    reportTat: '2–3 Weeks',
    clinicalNote:
      'Highest-resolution microbiome assay available — reads functional microbial genes directly instead of inferring pathways from 16S taxonomy alone.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734939007', label: 'Metagenomic sequencing' },
    faqs: [
      {
        question: 'How does shotgun metagenomics outperform 16S rRNA?',
        answer: 'It resolves closely related bacterial species and strains, detects fungi and DNA viruses, and reads real functional metabolic and antibiotic-resistance genes directly.',
      },
      {
        question: 'What are SCFA (butyrate) production pathways?',
        answer: 'Short-chain fatty acids like butyrate nourish colon lining cells and calm local inflammation; shotgun sequencing quantifies the actual microbial genes making them.',
      },
      {
        question: 'Does shotgun testing detect human DNA accidentally?',
        answer: 'Bioinformatics pipelines automatically filter and discard host human reads immediately so only anonymized microbial genomic data is analyzed.',
      },
      {
        question: 'What is the typical turnaround for deep shotgun reports?',
        answer: 'Because millions of reads undergo deep de-novo assembly and pathway annotation, results finalize within 2–3 weeks.',
      },
    ],
  },
  {
    slug: 'gut-dysbiosis-test',
    category: 'microbiome-testing',
    displayName: 'Gut Dysbiosis Test',
    metaTitle: 'Gut Dysbiosis Test (Microbial Imbalance) | Henotic',
    metaDescription:
      'Assess gut dysbiosis, depleted protective microbes & opportunistic overgrowth after antibiotics, travel or stress. Stabilized home stool NGS report.',
    h1: 'Gut Dysbiosis & Microbial Imbalance Test',
    tagline: 'Identifying depleted beneficial flora & opportunistic overgrowth.',
    quickAnswer:
      'A gut dysbiosis test specifically measures deviations from a balanced, resilient microbial community — highlighting loss of protective barrier bacteria, over-representation of pro-inflammatory pathobionts, low alpha diversity, and slowed post-antibiotic rebound. It gives clinicians and nutritionists targeted feedback to guide prebiotic fiber and restoration protocols.',
    clinicalIndications: [
      'Lingering bloating, loose stools, or food intolerance starting after antibiotics',
      'Persistent digestive disruption following severe traveler’s diarrhea',
      'Low dietary fiber intake paired with recurring abdominal sluggishness',
      'Evaluating protective Akkermansia and Faecalibacterium barrier levels',
    ],
    preparationSteps: [
      'Wait 2–4 weeks post-antibiotic unless mapping acute depletion specifically',
      'Record any recent gastroenteritis episodes or laxative use on form',
      'Collect cleanly using provided paper catch tray and stabilizing tube',
    ],
    sampleOrModality: 'Stabilized Stool · Dysbiosis Index & Barrier Taxa NGS',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Focused on dysbiosis index scoring and protective-vs-opportunistic ratios rather than diagnosing acute infectious food poisoning.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '423180005', label: 'Assessment of intestinal dysbiosis' },
    faqs: [
      {
        question: 'What causes gut dysbiosis?',
        answer: 'Frequent broad-spectrum antibiotics, ultra-processed low-fiber diets, acute gut infections, chronic stress, poor sleep, and heavy alcohol use all narrow beneficial diversity.',
      },
      {
        question: 'Is dysbiosis a permanent diagnosis?',
        answer: 'No — gut ecosystems remain remarkably plastic and routinely rebuild richness through varied plant fibers, legumes, fermented foods, and stress/sleep hygiene.',
      },
      {
        question: 'Should I take probiotics immediately before the dysbiosis test?',
        answer: 'Pause non-essential probiotic supplements 3–5 days beforehand so the report reflects your true resident ecosystem rather than transient capsule strains.',
      },
      {
        question: 'How does this compare to a SIBO breath test?',
        answer: 'SIBO breath tests examine gas fermentation inside the small intestine; stool dysbiosis testing characterizes large-intestine colon microbial balance.',
      },
    ],
  },
  {
    slug: 'gut-flora-analysis',
    category: 'microbiome-testing',
    displayName: 'Gut Flora Analysis',
    metaTitle: 'Gut Flora Analysis (Probiotic Balance) | Henotic',
    metaDescription:
      'Detailed gut flora analysis measuring Lactobacillus, Bifidobacterium, butyrate producers & fiber-fermenting balance from a home-stabilized stool kit.',
    h1: 'Gut Flora & Commensal Balance Analysis',
    tagline: 'Focused check on probiotic genera & fiber-fermenting flora.',
    quickAnswer:
      'Gut flora analysis maps your core resident probiotic and commensal bacteria — including Lactobacillus, Bifidobacterium, Bacteroides, Prevotella, and Roseburia — to clarify how efficiently your digestive tract ferments dietary fibers into protective nutrients. Reports translate relative percentages into straightforward food-diversity recommendations.',
    clinicalIndications: [
      'Evaluating natural Lactobacillus and Bifidobacterium presence prior to probiotics',
      'Matching fermented foods and prebiotic fibers to your personal enterotype',
      'Checking gut flora balance after long-term acid-blocker (PPI) or antacid use',
      'General preventive nutrition check for adults pursuing balanced plant diets',
    ],
    preparationSteps: [
      'Eat your regular everyday meals before sampling (avoid crash fasting)',
      'Skip probiotic curd/kefir supplements only if instructed to test bare baseline',
      'Seal kit tube tightly and hand off for ambient lab pickup',
    ],
    sampleOrModality: 'Home Stabilized Stool · Commensal Flora NGS Profile',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Highlights beneficial commensal flora & enterotype nutrition matching — distinct from shotgun pathogen/AMR gene profiling.',
    snomedOrLoincCode: { system: 'LOINC', code: '94081-7', label: 'Commensal gut flora DNA analysis' },
    faqs: [
      {
        question: 'What is a gut enterotype (Prevotella vs Bacteroides)?',
        answer: 'Enterotypes describe dominant long-term dietary clusters: plant/grain-rich diets favor Prevotella, while higher protein/animal-fat diets typically favor Bacteroides.',
      },
      {
        question: 'Do antacids (PPIs) alter normal gut flora?',
        answer: 'Yes — long-term acid suppression alters gastric pH barrier protection and can shift downstream bacterial composition slightly over time.',
      },
      {
        question: 'Should everyone with low Lactobacillus buy high-dose probiotics?',
        answer: 'Not necessarily — feeding native bacteria with diverse dietary fibers (oats, dal, onions, bananas, legumes) often yields more durable gains than random capsules.',
      },
      {
        question: 'Does stool color affect DNA extraction?',
        answer: 'Normal brown/golden shades extract cleanly; postpone collection if you have visible blood, watery acute diarrhea, or used barium contrast X-rays recently.',
      },
    ],
  },
  {
    slug: 'microbiome-dna-sequencing',
    category: 'microbiome-testing',
    displayName: 'Microbiome DNA Sequencing',
    metaTitle: 'Microbiome DNA Sequencing (Full NGS Workflow) | Henotic',
    metaDescription:
      'Clinical-grade microbiome DNA sequencing using bead-beating extraction & ISO-aligned QC pipelines for accurate bacterial & metagenomic profiling.',
    h1: 'Microbiome DNA Sequencing (Precision NGS Pipeline)',
    tagline: 'Mechanical bead-beating extraction + NGS for tough bacterial walls.',
    quickAnswer:
      'Microbiome DNA sequencing combines validated mechanical bead-beating extraction — essential to break open thick Gram-positive bacterial walls accurately — with high-throughput NGS sequencing and curated taxonomic databases. This prevents the extraction bias common in cheap test kits, delivering trustworthy relative abundance data for clinical wellness and research needs.',
    clinicalIndications: [
      'Selecting validated bead-beating NGS extraction for reliable Gram-positive reads',
      'Baseline sequencing for nutrition clinics, academic studies, or wellness programs',
      'Longitudinal comparisons demanding strict batch-to-batch extraction reproducibility',
      'High-resolution taxonomic DNA sequencing beyond basic culture plates',
    ],
    preparationSteps: [
      'Collect ambient-stabilized stool directly into barcoded DNA lysis tube',
      'Shake briskly for 30 seconds so preservation chemistry coats sample evenly',
      'Keep tube upright at cool room temperature away from direct sunlight until pickup',
    ],
    sampleOrModality: 'Bead-Beating Extraction + Curated Database NGS',
    reportTat: '10–21 Days (16S vs Shotgun)',
    clinicalNote:
      'Technical DNA-sequencing workflow ensuring low-bias lysis of thick-walled Gram-positive microbes across both 16S rRNA and shotgun metagenomics.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '734939007', label: 'Microbiome DNA sequencing' },
    faqs: [
      {
        question: 'Why does mechanical bead-beating matter in DNA sequencing?',
        answer: 'Some beneficial Firmicutes have tough cell walls that survive gentle chemical lysis, leading cheap kits to undercount them severely; bead-beating breaks walls evenly.',
      },
      {
        question: 'Why is culture testing not enough for gut microbes?',
        answer: 'Over 70% of healthy colonic bacteria are strict anaerobes that die instantly on exposure to air, making DNA sequencing indispensable.',
      },
      {
        question: 'Is my microbial sequencing data kept confidential?',
        answer: 'Yes — samples are barcoded securely and de-identified during bioinformatics processing; results are released strictly to authorized recipients.',
      },
      {
        question: 'Can I request raw sequencing insights for my doctor or researcher?',
        answer: 'Summary taxonomic tables and CSV abundance matrices can be arranged alongside the visual patient PDF when requested at booking.',
      },
    ],
  },

  // ─────────────────────── GENETIC TESTING — NON-WES (17) ───────────────────────
  {
    slug: 'prenatal-test',
    category: 'genetic-testing',
    displayName: 'Prenatal Diagnostic Test Hub',
    metaTitle: 'Prenatal Genetic Tests: Screening vs Diagnostic | Henotic',
    metaDescription:
      'Complete prenatal testing guide covering NIPT screening, Double/Quad markers, diagnostic karyotype, CMA & fetal anomaly follow-ups with counseling.',
    h1: 'Prenatal Genetic & Chromosomal Testing',
    tagline: 'Coordinated screening & diagnostic prenatal genetics with counseling.',
    quickAnswer:
      'Prenatal testing encompasses safe maternal blood screenings (Double Marker, Quadruple Marker, NIPT cfDNA) alongside definitive diagnostic tests performed on amniotic fluid or CVS (karyotype, QF-PCR, Chromosomal Microarray, Prenatal WES). Proper sequencing of tests matched to gestational age and ultrasound findings minimizes anxiety while protecting maternal and fetal health.',
    clinicalIndications: [
      'Routine first- or second-trimester trisomy risk assessment planning',
      'Evaluating high-risk Double Marker or thickened nuchal translucency (NT)',
      'Advanced maternal age, prior affected pregnancy, or known parental carrier',
      'Targeted diagnostic follow-up after structural anomalies on anomaly scan',
    ],
    preparationSteps: [
      'Carry exact gestational age ultrasound (CRL/dating scan) & OB/GYN prescription',
      'Complete mandatory Form F / PCPNDT & genetic consent paperwork where applicable',
      'Maternal blood tests need zero fasting; invasive samples require OB scheduling',
    ],
    sampleOrModality: 'Maternal Blood Screening & Invasive Prenatal Lab',
    reportTat: '24 Hrs–14 Days (Assay-Dependent)',
    clinicalNote:
      'Screening tests estimate probability; definitive confirmation of chromosomal conditions requires diagnostic CVS or amniocentesis analysis. Strict PCPNDT compliance — zero sex determination.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '429927006', label: 'Prenatal genetic testing' },
    faqs: [
      {
        question: 'What is the difference between prenatal screening and diagnostic tests?',
        answer: 'Screening tests (NIPT, Double Marker) safely measure risk probability from maternal blood. Diagnostic tests (CVS, amniocentesis) directly analyze fetal cells for definitive answers.',
      },
      {
        question: 'Does Henotic strictly follow PCPNDT regulations?',
        answer: 'Yes — absolutely zero fetal sex determination is performed or disclosed under any circumstance, in strict compliance with India’s PCPNDT Act.',
      },
      {
        question: 'Can prenatal blood tests be collected at home?',
        answer: 'Yes, routine maternal blood draws like Double Marker, Quad Marker, and NIPT support 24/7 doorstep pickup.',
      },
      {
        question: 'Is genetic counseling included for high-risk results?',
        answer: 'Yes — pre- and post-test counseling explains risk ratios clearly and helps couples navigate next clinical steps with their OB/GYN.',
      },
    ],
  },
  {
    slug: 'prenatal-genetic-testing',
    category: 'genetic-testing',
    displayName: 'Prenatal Genetic Testing',
    metaTitle: 'Prenatal Genetic Testing (AF / CVS / CMA / WES) | Henotic',
    metaDescription:
      'Diagnostic prenatal genetic testing on amniocentesis or CVS — QF-PCR, karyotype, CMA & fetal WES with PCPNDT compliance & rapid reporting.',
    h1: 'Diagnostic Prenatal Genetic Testing (CVS & Amniocentesis)',
    tagline: 'Definitive fetal chromosomal & single-gene testing post-ultrasound.',
    quickAnswer:
      'Diagnostic prenatal genetic testing analyzes fetal DNA obtained safely via Chorionic Villus Sampling (CVS, 11–14 wks) or Amniocentesis (16+ wks) by your fetal medicine specialist. Labs perform rapid QF-PCR/FISH (24–72 hrs), karyotyping, Chromosomal Microarray (CMA), or targeted single-gene/WES panels to confirm or rule out suspected genetic conditions definitively.',
    clinicalIndications: [
      'Confirming a high-risk NIPT or Double/Quad Marker screening result',
      'Fetal structural anomalies seen on NT or Level-2 anomaly ultrasound',
      'Known parental balanced translocation or single-gene carrier mutations',
      'Prior child affected by a confirmed autosomal recessive or X-linked disorder',
    ],
    preparationSteps: [
      'Coordinate sterile sample handoff directly from your OB/Fetal Medicine clinic',
      'Include maternal blood sample (for MCC exclusion) alongside AF/CVS specimen',
      'Ensure signed genetic consent and mandatory clinical indication records accompany sample',
    ],
    sampleOrModality: 'AF / CVS Specimen · QF-PCR, Karyotype, CMA & WES',
    reportTat: '2–3 Days (QF-PCR) · 10–14 Days (CMA/Karyotype)',
    clinicalNote:
      'Strictly performed under physician prescription with mandatory Maternal Cell Contamination (MCC) checks and full PCPNDT Act compliance.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '395557000', label: 'Diagnostic prenatal genetic testing' },
    faqs: [
      {
        question: 'Why do labs ask for a small tube of mother’s blood with amniocentesis?',
        answer: 'Maternal Cell Contamination (MCC) testing verifies that analyzed DNA belongs purely to the fetus rather than trace maternal cells from the needle path.',
      },
      {
        question: 'How fast does rapid QF-PCR confirm Down syndrome?',
        answer: 'QF-PCR returns rapid results for chromosomes 13, 18, and 21 within 24–72 hours while full karyotype or microarray runs in parallel.',
      },
      {
        question: 'Does Henotic perform the amniocentesis procedure itself?',
        answer: 'No — the diagnostic collection procedure is performed by your treating fetal medicine doctor; our lab manages cold-chain pickup, testing, and rapid digital reporting.',
      },
      {
        question: 'Are results compliant with Indian PCPNDT laws?',
        answer: 'Yes — sex chromosomes are reported solely for clinical aneuploidy syndromes when medically indicated, never for fetal sex disclosure.',
      },
    ],
  },
  {
    slug: 'karyotype-test',
    category: 'genetic-testing',
    displayName: 'Karyotype Test (G-Banded)',
    metaTitle: 'Karyotype Test (Peripheral Blood 23 Pairs) | Henotic',
    metaDescription:
      'High-resolution G-banded blood karyotype test checking all 46 chromosomes for trisomies, translocations, infertility & recurrent miscarriage.',
    h1: 'G-Banded Karyotype Test (Chromosome Count & Structure)',
    tagline: 'Microscopic mapping of all 46 chromosomes & balanced rearrangements.',
    quickAnswer:
      'A G-banded karyotype test photographs and aligns all 46 human chromosomes under high-power microscopy after live lymphocyte cell culture. It uniquely detects numerical abnormalities (Down, Turner, Klinefelter syndromes) AND balanced structural translocations or inversions — making it indispensable in infertility, azoospermia, and recurrent pregnancy loss workups.',
    clinicalIndications: [
      'Couple workup for 2 or more unexplained recurrent miscarriages',
      'Male factor severe oligospermia/azoospermia or primary amenorrhea in women',
      'Suspected Down (T21), Edwards (T18), Patau (T13), Turner, or Klinefelter syndrome',
      'Confirming familial balanced Robertsonian or reciprocal translocations',
    ],
    preparationSteps: [
      'Requires fresh green-top Sodium Heparin blood tube (do NOT substitute EDTA)',
      'Keep tube at room temperature — never freeze or chill live cells before culture',
      'No fasting required; collect early in the week for brisk culture setup',
    ],
    sampleOrModality: 'Sodium Heparin Whole Blood · G-Banded Cytogenetics',
    reportTat: '10–14 Working Days',
    clinicalNote:
      'Still the gold standard for balanced translocations missed by CMA/NGS; resolution is ~5–10 Mb, so pair with CMA for tiny submicroscopic deletions.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '405824009', label: 'Chromosome karyotyping' },
    faqs: [
      {
        question: 'Why must karyotype use a green-top Heparin tube instead of EDTA?',
        answer: 'Karyotyping needs live white blood cells to divide in lab culture; EDTA chelates essential ions and kills dividing capability, whereas Sodium Heparin preserves live cells.',
      },
      {
        question: 'Why should BOTH partners test karyotype after recurrent miscarriages?',
        answer: 'A completely healthy partner can silently carry a balanced translocation (~3–5% of couples), causing imbalanced chromosomes in embryos and repeated losses.',
      },
      {
        question: 'Can karyotyping spot single-gene diseases like thalassemia?',
        answer: 'No — karyotype sees large chromosome bands only. Single-gene conditions require targeted molecular PCR or NGS testing.',
      },
      {
        question: 'How long does cell culture take before results finalize?',
        answer: 'Blood cells are stimulated to divide for 72 hours, harvested, banded, imaged, and manually verified across 20+ metaphases — finalizing in 10–14 working days.',
      },
    ],
  },
  {
    slug: 'chromosomal-analysis',
    category: 'genetic-testing',
    displayName: 'Chromosomal Analysis',
    metaTitle: 'Chromosomal Analysis (Karyotype, FISH & CMA) | Henotic',
    metaDescription:
      'Complete chromosomal analysis integrating G-banded karyotyping, rapid FISH probes & Chromosomal Microarray matched to fertility & pediatric needs.',
    h1: 'Comprehensive Chromosomal Analysis',
    tagline: 'Matched cytogenetic tier — karyotype, rapid FISH, or high-res CMA.',
    quickAnswer:
      'Chromosomal analysis evaluates whole-chromosome number and structural integrity using the technique matched to resolution needs: conventional G-banded karyotyping (balanced translocations), targeted rapid FISH (24–48 hr microdeletion/aneuploidy confirmation), or high-resolution Chromosomal Microarray (submicroscopic CNVs). Proper assay matching prevents missed findings and redundant testing.',
    clinicalIndications: [
      'Recurrent early pregnancy losses, primary infertility, or premature ovarian failure',
      'Neonatal hypotonia, atypical features, or suspected chromosomal syndromes',
      'Rapid hematology confirmation (e.g., BCR-ABL, PML-RARA, 17p deletion)',
      'Choosing between broad whole-chromosome imaging vs tiny microdeletion detection',
    ],
    preparationSteps: [
      'Check exact tube requirement (Heparin for karyotype/FISH vs EDTA for CMA)',
      'Share physician indication notes so cytogeneticists select correct banding/probes',
      'No fasting needed for constitutional peripheral blood samples',
    ],
    sampleOrModality: 'Tiered Cytogenetics (Karyotype / FISH / CMA)',
    reportTat: '2–14 Working Days',
    clinicalNote:
      'Broad umbrella guiding choice between microscopy karyotype (balanced SVs), rapid targeted FISH, and high-resolution CMA (tiny CNVs).',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '405824009', label: 'Chromosomal analysis' },
    faqs: [
      {
        question: 'When should I choose FISH over a full karyotype?',
        answer: 'FISH uses glowing DNA probes for one specific question (like DiGeorge 22q11.2 or BCR-ABL) in 24–72 hours; it does not scan unrelated chromosomes.',
      },
      {
        question: 'Can a normal karyotype miss autism-related microdeletions?',
        answer: 'Yes — karyotype resolution stops around 5–10 Mb, which is why developmental evaluations pair Chromosomal Microarray (CMA).',
      },
      {
        question: 'Are bone marrow chromosomal tests handled differently?',
        answer: 'Yes — oncology bone marrow samples follow urgent heparinized transport and specialized hematology probe panels.',
      },
      {
        question: 'Do both male and female infertility workups use chromosomal analysis?',
        answer: 'Yes — alongside Y-chromosome microdeletion testing in severe male factor cases, karyotyping remains a core guideline test.',
      },
    ],
  },
  {
    slug: 'genetic-test',
    category: 'genetic-testing',
    displayName: 'Clinical Genetic Testing',
    metaTitle: 'Clinical Genetic Testing & DNA Diagnostics | Henotic',
    metaDescription:
      'Comprehensive NABL-partner clinical genetic testing for inherited diseases, cancer risk, fertility & rare disorders with counseling & home pickup.',
    h1: 'Clinical Genetic Testing Services',
    tagline: 'End-to-end diagnostic DNA testing across rare, cardiac & cancer care.',
    quickAnswer:
      'Clinical genetic testing examines chromosomes, single genes, or entire genomes to confirm inherited diagnoses, clarify future disease risks, guide precision treatments, and inform family planning. Our specialists route samples cleanly across PCR, Sanger, karyotype, microarray, targeted panels, WES, and WGS — backed by confidential handling and genetic counseling.',
    clinicalIndications: [
      'Confirming a suspected single-gene or chromosomal inherited condition',
      'Evaluating personal/family history of premature cancer or cardiac events',
      'Carrier checks prior to marriage or pregnancy planning',
      'Clarifying treatment options in targeted oncology or pharmacogenetics',
    ],
    preparationSteps: [
      'No fasting needed for standard blood or buccal swab genetic tests',
      'Bring family medical notes or prior relative mutation reports if known',
      'Review pre-test counseling options to pick the leanest, exact test',
    ],
    sampleOrModality: 'Full-Spectrum Molecular & Cytogenetic Lab Network',
    reportTat: '5 Days–4 Weeks (Test-Dependent)',
    clinicalNote:
      'Diagnostic overview connecting single-gene PCR, karyotyping, carrier screening, and broad NGS under strict clinical confidentiality.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '405825005', label: 'Genetic testing' },
    faqs: [
      {
        question: 'Do I need a doctor’s prescription for clinical genetic testing?',
        answer: 'Diagnostic and prenatal tests require a treating clinician’s prescription; pre-test counseling can help clarify indications for carrier or wellness queries.',
      },
      {
        question: 'How reliable are blood vs saliva samples for DNA tests?',
        answer: 'Both yield identical genetic DNA — blood reliably provides larger, cleaner DNA volumes preferred by clinical NGS and cytogenetic laboratories.',
      },
      {
        question: 'Will a genetic test result change during my lifetime?',
        answer: 'Your germline DNA stays stable for life, though scientific interpretation databases improve continually — making future reanalysis valuable.',
      },
      {
        question: 'Is doorstep collection safe for genetic tubes?',
        answer: 'Yes — barcoded ambient EDTA/heparin pickup preserves integrity across all covered localities.',
      },
    ],
  },
  {
    slug: 'genetic-screening',
    category: 'genetic-testing',
    displayName: 'Genetic Screening (Healthy Adults)',
    metaTitle: 'Genetic Screening for Healthy Adults & Risk | Henotic',
    metaDescription:
      'Proactive genetic screening for healthy adults — hereditary cancer, cardiac risk & silent recessive carrier status with counseling. Home pickup.',
    h1: 'Preventive Genetic Screening',
    tagline: 'Proactive risk & carrier screening for asymptomatic individuals.',
    quickAnswer:
      'Preventive genetic screening evaluates healthy, symptom-free individuals for silent actionable risks — including hereditary cancer predisposition (BRCA/Lynch), inherited heart conditions (HCM/FH), pharmacogenetic drug-response clues, and recessive carrier status (thalassemia, SMA, cystic fibrosis). Knowing silent risks empowers earlier surveillance rather than reactive late treatment.',
    clinicalIndications: [
      'Healthy adults seeking proactive insight into hereditary cancer or heart risk',
      'Couples planning pregnancy checking shared recessive disease carriage',
      'Pharmacogenetic screening before complex psychiatric or cardiac medications',
      'Individuals adopted or with incomplete biological family health histories',
    ],
    preparationSteps: [
      'No fasting needed — quick EDTA blood draw or stabilized saliva swab',
      'Consider pre-test counseling to understand screening limits and privacy',
      'Complete signed consent outlining opt-in/opt-out actionable findings',
    ],
    sampleOrModality: 'Preventive Actionable NGS / Carrier Screening Panel',
    reportTat: '2–3 Weeks',
    clinicalNote:
      'Screening assesses risk probability in healthy adults — a positive hit warrants specialist follow-up, not automatic diagnosis of active disease.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '399450003', label: 'Genetic screening' },
    faqs: [
      {
        question: 'Does a clear genetic screening guarantee I will never get cancer?',
        answer: 'No. Most cancers and heart diseases stem from lifestyle, age, and complex polygenic factors rather than a single high-risk inherited mutation.',
      },
      {
        question: 'What is the difference between screening and diagnostic testing?',
        answer: 'Screening checks healthy people for silent risk; diagnostic testing investigates existing symptoms or abnormal scans to pinpoint an exact cause.',
      },
      {
        question: 'What should I do if a screening flags a Pathogenic mutation?',
        answer: 'Meet a certified genetic counselor and specialist to design tailored earlier surveillance (such as MRI screening, colonoscopy, or lipid targets).',
      },
      {
        question: 'Should family members be told if I screen positive?',
        answer: 'Yes — first-degree relatives (parents, siblings, adult children) often benefit greatly from targeted low-cost cascade testing.',
      },
    ],
  },
  {
    slug: 'genetic-counselling',
    category: 'genetic-testing',
    displayName: 'Genetic Counseling Consultation',
    metaTitle: 'Genetic Counseling Consultation (Pre & Post) | Henotic',
    metaDescription:
      'Certified pre-test & post-test genetic counseling explaining pedigree risk, NIPT/WES/CMA choices, VUS findings & family planning clearly online.',
    h1: 'Certified Pre- & Post-Test Genetic Counseling',
    tagline: 'Compassionate guidance clarifying test choice, results & family risk.',
    quickAnswer:
      'Genetic counseling connects patients and families with board-certified specialists who construct a 3-generation family pedigree, recommend the exact right genetic test (avoiding costly over-testing), explain complex Pathogenic or VUS reports in plain language, and support emotional and reproductive decision-making confidentially.',
    clinicalIndications: [
      'Before ordering WES, WGS, carrier panels, or hereditary cancer testing',
      'Explaining high-risk NIPT, abnormal prenatal ultrasound, or VUS lab reports',
      'Evaluating consanguineous marriage or family history of recurrent loss',
      'Planning cascade testing and reproductive options for affected families',
    ],
    preparationSteps: [
      'Gather prior genetic reports, ultrasound scans, and 3-generation family notes',
      'List your main questions so every concern is addressed unhurriedly',
      'Invite your spouse or close family member to join the video or clinic session',
    ],
    sampleOrModality: 'Video / In-Person Clinical Genetic Consultation',
    reportTat: 'Written Clinical Summary PDF (24–48 Hrs)',
    clinicalNote:
      'Non-directive, confidential medical counseling — we present clear probabilities and options while respecting your personal values and choices.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '79841006', label: 'Genetic counseling' },
    faqs: [
      {
        question: 'Why speak with a genetic counselor BEFORE buying a DNA test?',
        answer: 'Pre-test counseling often saves substantial money and anxiety by picking the exact targeted panel instead of unnecessarily broad tests full of uncertain hits.',
      },
      {
        question: 'Can counseling sessions be done online from home?',
        answer: 'Yes — secure tele-counseling sessions accommodate couples, busy families, and outstation relatives comfortably.',
      },
      {
        question: 'Will a genetic counselor tell me what decision to make?',
        answer: 'Never. Genetic counseling is strictly non-directive — explaining facts, risks, and options clearly so you make the decision right for your family.',
      },
      {
        question: 'Do I receive a written summary after the session?',
        answer: 'Yes — a structured clinical summary capturing pedigree risk, recommended next tests, and follow-up plan is shared afterward.',
      },
    ],
  },
  {
    slug: 'carrier-screening',
    category: 'genetic-testing',
    displayName: 'Expanded Carrier Screening',
    metaTitle: 'Expanded Carrier Screening for Couples | Henotic',
    metaDescription:
      'Couple or solo expanded carrier screening checking 300+ recessive genes including beta-thalassemia, SMA, cystic fibrosis & DMD before pregnancy.',
    h1: 'Expanded Carrier Screening (Preconception & Prenatal)',
    tagline: 'Checking 300+ silent recessive conditions including thalassemia & SMA.',
    quickAnswer:
      'Expanded carrier screening tests healthy prospective parents for hundreds of silent autosomal-recessive and X-linked mutations — including beta-thalassemia, Spinal Muscular Atrophy (SMA), DMD, cystic fibrosis, and metabolic disorders common in Indian populations. Most carriers feel completely healthy; screening identifies couples facing a 25% pregnancy risk early enough to plan safely.',
    clinicalIndications: [
      'Preconception planning before natural conception or IVF/donor cycles',
      'Consanguineous (related-family) marriages carrying elevated shared risk',
      'Early first-trimester pregnancy baseline when partner status is unknown',
      'Family history of thalassemia, SMA, hearing loss, or metabolic illness',
    ],
    preparationSteps: [
      'No fasting needed — 4 mL EDTA blood per partner (home pickup available)',
      'Share ancestry, region, and any consanguinity notes on requisition',
      'Consider sequential (one partner first) vs simultaneous couple testing',
    ],
    sampleOrModality: 'EDTA Blood · Multi-Gene Carrier NGS + SMA/FMR1 Assay',
    reportTat: '2–3 Weeks',
    clinicalNote:
      'Ensure selected panel explicitly includes SMN1 copy number (SMA), HBB (beta-thalassemia), and FMR1 (Fragile X) as standard short-read NGS alone can miss them.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '443988007', label: 'Genetic carrier screening' },
    faqs: [
      {
        question: 'If I am a healthy carrier, does my baby definitely get the disease?',
        answer: 'No. For autosomal recessive genes, both parents must carry a mutation in the SAME gene for each pregnancy to face a 25% risk — otherwise offspring are unaffected.',
      },
      {
        question: 'Why is expanded carrier screening especially relevant in India?',
        answer: 'Beta-thalassemia, SMA, and certain regional recessive metabolic traits have notable carrier rates across Indian communities, often with zero prior family clues.',
      },
      {
        question: 'Should both partners test together or one first?',
        answer: 'Testing simultaneously saves time during active pregnancy or IVF planning; testing sequentially spreads cost if preconception timing is relaxed.',
      },
      {
        question: 'What options exist if both partners carry the same gene?',
        answer: 'Options discussed confidentially with counseling include IVF with PGT-M embryo testing, early prenatal diagnosis, donor gametes, or tailored birth preparedness.',
      },
    ],
  },
  {
    slug: 'dna-test',
    category: 'genetic-testing',
    displayName: 'DNA Testing Services',
    metaTitle: 'DNA Testing: Medical, Relationship & Ancestral | Henotic',
    metaDescription:
      'Confidential accredited DNA testing spanning medical genetics, pharmacogenetics, relationship verification & targeted mutation checks. Home pickup.',
    h1: 'Confidential DNA Testing Services',
    tagline: 'Accredited DNA extraction for medical, carrier & relationship clarity.',
    quickAnswer:
      'DNA testing encompasses a broad spectrum of validated molecular assays — from clinical mutation detection and medication-response pharmacogenetics to verified STR relationship testing. All specimens are collected under strict barcoded chain-of-custody and processed inside ISO-aligned molecular laboratories with transparent confidentiality.',
    clinicalIndications: [
      'Confirming a specific known family DNA mutation (single-site Sanger test)',
      'Pharmacogenetic checks optimizing cardiac, mental health, or pain drug dosing',
      'Confidential paternity, maternity, or sibling STR relationship verification',
      'Identifying optimal DNA test category prior to sample collection',
    ],
    preparationSteps: [
      'No fasting needed — buccal cheek swab or EDTA blood based on test type',
      'Wait 30 minutes after eating/brushing/smoking before oral cheek swabs',
      'Bring valid government photo ID for legal chain-of-custody relationship tests',
    ],
    sampleOrModality: 'Buccal Swab / EDTA Blood · PCR, Sanger, STR & NGS',
    reportTat: '5–14 Working Days',
    clinicalNote:
      'Distinct from whole-genome discovery: choose single-site or targeted DNA testing when the exact question (known mutation or STR relationship) is already defined.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '405825005', label: 'DNA analysis' },
    faqs: [
      {
        question: 'Are painless cheek swabs as accurate as blood for DNA testing?',
        answer: 'Yes — buccal epithelial cells contain the exact same DNA sequence as white blood cells and are preferred for non-invasive relationship testing.',
      },
      {
        question: 'How strictly is privacy protected during DNA testing?',
        answer: 'Reports are password-protected and delivered solely to authorized signatories verified on the original requisition form.',
      },
      {
        question: 'Does a legal DNA test differ from a personal peace-of-mind test?',
        answer: 'Yes. Legal/court-admissible tests require witnessed photo-ID verification, thumbprints, and tamper-evident chain-of-custody sealing.',
      },
      {
        question: 'Can you test a specific mutation found in my sibling?',
        answer: 'Yes — bringing your relative’s exact lab report lets the lab run a fast, affordable single-site Sanger confirmation instead of a full panel.',
      },
    ],
  },
  {
    slug: 'dna-analysis',
    category: 'genetic-testing',
    displayName: 'DNA Analysis & Reinterpretation',
    metaTitle: 'DNA Analysis, Sanger Confirmation & Re-Check | Henotic',
    metaDescription:
      'Targeted DNA analysis, familial variant Sanger confirmation & archival raw-data VCF reinterpretation to clarify older or uncertain genetic reports.',
    h1: 'Specialized DNA Analysis & Variant Reinterpretation',
    tagline: 'Focused sequence confirmation, segregation checks & VCF reanalysis.',
    quickAnswer:
      'DNA analysis covers precision molecular interpretation beyond raw lab testing — including targeted Sanger confirmation of NGS hits, familial segregation checks clarifying VUS status, methylation-specific PCR (imprinting disorders), and clinical reanalysis of older WES/WGS raw data files (FASTQ/VCF) against newly published global gene discoveries.',
    clinicalIndications: [
      'Reanalyzing 1–3+ year old negative WES/WGS raw data with updated databases',
      'Familial segregation testing checking whether a VUS tracks with affected relatives',
      'Single-site Sanger verification of a known pathogenic variant in family members',
      'Methylation analysis for imprinting syndromes (Prader-Willi, Angelman, Beckwith)',
    ],
    preparationSteps: [
      'Share prior report PDFs, raw FASTQ/VCF links, or exact HGVS variant syntax',
      'Confirm updated patient clinical symptoms for fresh HPO phenotype matching',
      'Include consent paperwork from every family member submitting swabs/blood',
    ],
    sampleOrModality: 'Bioinformatic Reanalysis · Sanger / MS-PCR / Segregation',
    reportTat: '7–14 Working Days',
    clinicalNote:
      'Often resolves older inconclusive exomes at a fraction of the price of re-sequencing DNA from scratch.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '405825005', label: 'Molecular DNA analysis' },
    faqs: [
      {
        question: 'Why does reanalyzing old WES data find new answers?',
        answer: 'Hundreds of new gene-disease associations are published every year, so a variant classified as uncertain in 2022 may be clearly diagnostic today.',
      },
      {
        question: 'How does familial segregation help reclassify a VUS?',
        answer: 'If a rare VUS is absent in unaffected adult relatives and present in every affected relative (or freshly de novo in a child), certainty shifts meaningfully.',
      },
      {
        question: 'What is MS-PCR methylation testing?',
        answer: 'Methylation-specific PCR checks chemical gene-silencing tags from mom vs dad, diagnosing imprinting disorders missed by standard DNA spelling scans.',
      },
      {
        question: 'Do I need to give a fresh blood sample for raw VCF reanalysis?',
        answer: 'No — if your prior lab supplies intact FASTQ/VCF files, reanalysis runs entirely digitally without a new blood draw.',
      },
    ],
  },
  {
    slug: 'paternity-test',
    category: 'genetic-testing',
    displayName: 'Paternity DNA Test',
    metaTitle: 'Confidential Paternity DNA Test (24+ STR) | Henotic',
    metaDescription:
      'Accurate 24+ STR marker paternity DNA testing using painless cheek swabs — discreet peace-of-mind or witnessed legal chain-of-custody options.',
    h1: 'Paternity DNA Test (24+ STR Marker Profiling)',
    tagline: 'Definitive father-child biological verification via painless cheek swabs.',
    quickAnswer:
      'A paternity DNA test compares 24 or more Short Tandem Repeat (STR) genetic loci between the child and alleged father (with optional mother sample for maximum precision). Processed under accredited QC protocols using painless cheek swabs or blood, it yields >99.99% probability of paternity when included and 100% exclusion when unrelated.',
    clinicalIndications: [
      'Discreet personal peace-of-mind biological paternity verification',
      'Legal documentation or court/embassy requests (strict witnessed chain-of-custody)',
      'Immigration, passport, or inheritance biological verification when requested',
      'Optional inclusion of mother’s swab to strengthen complex statistical indexes',
    ],
    preparationSteps: [
      'Avoid food, drinks, chewing gum, or smoking 30 min prior to cheek swab',
      'Carry original government photo IDs & passport photos for legal tests',
      'Ensure written consent from legal guardian for any minor participant',
    ],
    sampleOrModality: 'Buccal Swab / Blood · 24+ Locus STR Capillary Electrophoresis',
    reportTat: '5–7 Working Days',
    clinicalNote:
      'Strictly postnatal testing; India prohibits prenatal sex disclosure and maintains strict chain-of-custody verification for all legal/embassy paternity certificates.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '309551001', label: 'Paternity DNA testing' },
    faqs: [
      {
        question: 'How accurate is a 24+ marker STR paternity test?',
        answer: 'Accredited STR testing yields 0% probability (100% exclusion) if not the biological father, and typically >99.99% probability of paternity when included.',
      },
      {
        question: 'Is testing the mother mandatory?',
        answer: 'No — testing just the alleged father and child is highly accurate. Including the mother simply speeds resolution if a rare natural STR mutation occurs.',
      },
      {
        question: 'Is the cheek swab painful for newborns or infants?',
        answer: 'No — wiping a soft cotton swab gently inside the baby’s cheek for 15 seconds is completely painless and safe from birth.',
      },
      {
        question: 'How are confidentiality and privacy maintained?',
        answer: 'Results are shared solely with the authorized consenting parties named on the intake form using encrypted digital PDFs or sealed envelopes.',
      },
    ],
  },
  {
    slug: 'relationship-dna-test',
    category: 'genetic-testing',
    displayName: 'Relationship DNA Test',
    metaTitle: 'Relationship DNA Test: Sibling & Grandparent | Henotic',
    metaDescription:
      'Verify full/half sibling, grandparent, avuncular (aunt/uncle) or twin zygosity relationships using extended multi-marker STR DNA testing.',
    h1: 'Extended Relationship DNA Testing',
    tagline: 'Sibling, grandparent, avuncular & identical-twin zygosity verification.',
    quickAnswer:
      'When a biological parent is unavailable for paternity testing, relationship DNA testing evaluates extended family links — including full vs half siblingship, grandparentage, aunt/uncle (avuncular) relationships, and monozygotic vs dizygotic twin zygosity. Extended 24–40+ STR marker statistics calculate likelihood ratios clearly for personal or legal needs.',
    clinicalIndications: [
      'Confirming full vs half biological siblingship when parents are unavailable',
      'Grandparentage testing verifying biological link to paternal grandparents',
      'Avuncular (aunt/uncle) biological relationship probability assessment',
      'Twin zygosity test confirming identical vs fraternal twins',
    ],
    preparationSteps: [
      'Rinse mouth lightly with plain water and pause eating 30 min prior to swab',
      'Include known shared parent (e.g., mother) whenever possible to boost precision',
      'Present photo ID and legal authorization forms for official chain-of-custody',
    ],
    sampleOrModality: 'Buccal Swab / Blood · Extended 24–40+ STR Analysis',
    reportTat: '7–10 Working Days',
    clinicalNote:
      'Extended kinship tests rely on likelihood ratios rather than binary parent-child matching; adding an extra known relative sharpens statistical certainty considerably.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '309551001', label: 'Kinship DNA relationship testing' },
    faqs: [
      {
        question: 'Why are sibling tests less black-and-white than paternity tests?',
        answer: 'A child always shares exactly 50% of markers with each parent, whereas full siblings randomly share between ~35% and 65% of DNA — making extended marker sets vital.',
      },
      {
        question: 'How does including the mother improve a sibling DNA test?',
        answer: 'Knowing which alleles came from the mother isolates the paternal contribution directly, dramatically narrowing ambiguity.',
      },
      {
        question: 'Can a twin zygosity test prove identical vs fraternal twins?',
        answer: 'Yes — identical (monozygotic) twins match at 100% of STR loci tested, whereas fraternal twins differ like ordinary siblings.',
      },
      {
        question: 'Do both grandparents improve accuracy in grandparentage tests?',
        answer: 'Yes — testing both paternal grandparents together allows near-paternity-level reconstruction accuracy.',
      },
    ],
  },
  {
    slug: 'molecular-diagnostics',
    category: 'genetic-testing',
    displayName: 'Molecular Diagnostics',
    metaTitle: 'Molecular Diagnostics: PCR, RT-PCR & FISH | Henotic',
    metaDescription:
      'Fast ISO 15189 molecular diagnostics spanning real-time PCR, viral load quantification, HLA typing, oncology hotspots & inherited single-gene PCR.',
    h1: 'Molecular Diagnostics (PCR, Viral Load & Oncology Assays)',
    tagline: 'Rapid nucleic-acid amplification detecting pathogens & key mutations.',
    quickAnswer:
      'Molecular diagnostics utilizes high-sensitivity nucleic-acid techniques — including real-time PCR, RT-PCR, digital droplet PCR (ddPCR), Sanger sequencing, and HLA typing — to deliver fast, targeted answers for viral loads (HBV/HCV/HIV), syndromic infections, hematologic translocations, pharmacogenetic alleles, and common single-gene disorders like thalassemia or Factor V Leiden.',
    clinicalIndications: [
      'Quantitative viral load tracking (HBV DNA, HCV RNA, HIV-1 RNA, CMV)',
      'Targeted inherited PCR checks (beta-thalassemia, Factor V Leiden, HFE, HLA-B27)',
      'Rapid oncology hotspot tests (EGFR, KRAS, BRAF, JAK2 V617F, BCR-ABL)',
      'Multiplex respiratory, meningitis, STI, or gastrointestinal pathogen PCR panels',
    ],
    preparationSteps: [
      'No fasting needed for most molecular blood or swab PCR tests',
      'Check exact tube type (EDTA, viral transport medium, or sterile urine)',
      'Note current antiviral or targeted drug therapy for viral/MRD quantification',
    ],
    sampleOrModality: 'Real-Time PCR / RT-PCR / ddPCR / Sanger Platforms',
    reportTat: '24 Hrs–5 Working Days',
    clinicalNote:
      'Rapid, targeted single- or few-target nucleic-acid assays — faster and leaner than broad multi-gene NGS sequencing when the clinical target is already known.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '440545006', label: 'Molecular diagnostic testing' },
    faqs: [
      {
        question: 'When is PCR faster and better than Next-Generation Sequencing?',
        answer: 'PCR wins when testing a known viral load, single hotspot (like JAK2 V617F or HLA-B27), or urgent infection — delivering answers within 24–72 hours.',
      },
      {
        question: 'What does an "undetectable" viral load mean?',
        answer: 'It means viral copies fell below the assay’s lower limit of quantification — reflecting strong treatment suppression rather than necessarily zero dormant virus.',
      },
      {
        question: 'Is HLA-B27 PCR useful for chronic lower back stiffness?',
        answer: 'Yes — rheumatologists combine HLA-B27 positivity with inflammatory markers (CRP/ESR) and sacroiliac MRI when evaluating ankylosing spondylitis.',
      },
      {
        question: 'Can JAK2 or BCR-ABL be monitored periodically via blood?',
        answer: 'Yes — quantitative blood PCR cleanly monitors molecular remission trends in myeloproliferative disorders and CML.',
      },
    ],
  },
  {
    slug: 'cytogenetics',
    category: 'genetic-testing',
    displayName: 'Clinical Cytogenetics',
    metaTitle: 'Clinical Cytogenetics: Blood & Marrow Studies | Henotic',
    metaDescription:
      'Accredited clinical cytogenetics spanning constitutional karyotyping, hematology-oncology bone marrow metaphases & targeted FISH probe panels.',
    h1: 'Clinical Cytogenetics (Constitutional & Hematologic)',
    tagline: 'Microscopic chromosome architecture & FISH across blood and marrow.',
    quickAnswer:
      'Clinical cytogenetics studies whole-chromosome structure, banding abnormalities, and acquired rearrangements inside dividing cells from peripheral blood, bone marrow aspirates, or prenatal tissues. Supporting both constitutional genetics (infertility, congenital syndromes) and hematology-oncology (leukemia/lymphoma risk stratification), cytogenetics pairs classical G-banding with targeted fluorescent FISH.',
    clinicalIndications: [
      'Leukemia, MDS, or multiple myeloma bone marrow chromosomal risk staging',
      'Constitutional balanced translocation checks in infertility & miscarriage',
      'Targeted FISH confirmation for microdeletions or lymphoma gene rearrangements',
      'Chimerism or remission metaphase surveillance post-hematologic therapy',
    ],
    preparationSteps: [
      'Use fresh Sodium Heparin collection tubes — never refrigerate or freeze',
      'Coordinate same-day pickup so bone marrow/blood reaches culture incubator fast',
      'Attach CBC differential, flow cytometry, or morphology slides for marrow cases',
    ],
    sampleOrModality: 'Live-Cell Culture G-Banding + Targeted FISH',
    reportTat: '3–14 Working Days',
    clinicalNote:
      'Specialized live-cell chromosomal specialty serving both constitutional genetics and hematology-oncology marrow evaluations.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '442254007', label: 'Cytogenetic analysis' },
    faqs: [
      {
        question: 'Why does bone marrow cytogenetics require urgent same-day transport?',
        answer: 'Leukemic marrow cells lose viability rapidly outside the body; timely setup preserves metaphase quality needed to spot prognostic translocations.',
      },
      {
        question: 'How many cells are examined in a standard karyotype?',
        answer: 'Laboratories typically count 20 metaphases (and expand to 30–50 when mosaicism is suspected) to spot mixed cell populations reliably.',
      },
      {
        question: 'Can FISH replace classical marrow karyotyping?',
        answer: 'No — FISH only illuminates pre-selected probes, whereas classical karyotyping discovers unexpected global numerical or structural changes.',
      },
      {
        question: 'What does "mosaicism" mean on a cytogenetic report?',
        answer: 'Mosaicism means two or more distinct chromosomal cell lines exist inside the same person — often producing milder or variable clinical traits.',
      },
    ],
  },
  {
    slug: 'fertility-genetic-test',
    category: 'genetic-testing',
    displayName: 'Fertility Genetic Test',
    metaTitle: 'Fertility Genetic Test (Male & Female Panel) | Henotic',
    metaDescription:
      'Targeted fertility genetic workup: karyotype, Y-chromosome microdeletion (AZF), CFTR, fragile X premutation & recurrent implantation loss checks.',
    h1: 'Fertility Genetic Testing (Male & Female Workup)',
    tagline: 'Identifying genetic causes of azoospermia, POF & repeated IVF failure.',
    quickAnswer:
      'Fertility genetic testing investigates inherited causes of subfertility, severe low sperm count (azoospermia/oligospermia), premature ovarian insufficiency (POI), or recurrent miscarriage. Key targeted panels include couple karyotyping, Y-chromosome AZF microdeletion testing, CFTR (congenital absence of vas deferens), and FMR1 Fragile X premutation screening prior to ICSI/IVF.',
    clinicalIndications: [
      'Severe male factor infertility (<5 million/mL sperm count or azoospermia)',
      'Premature ovarian insufficiency (POI) or low AMH before age 40',
      'Congenital bilateral absence of vas deferens (CBAVD) requiring CFTR screening',
      'Recurrent implantation failure or 2+ unexplained early miscarriages',
    ],
    preparationSteps: [
      'No fasting required — routine EDTA + Sodium Heparin tubes as specified',
      'Attach semen analysis, AMH/FSH hormones, and prior IVF cycle summaries',
      'Consider testing both partners together before starting ICSI stimulation',
    ],
    sampleOrModality: 'Karyotype + AZF Y-Microdeletion + CFTR / FMR1 PCR',
    reportTat: '7–14 Working Days',
    clinicalNote:
      'Specifically addresses subfertility etiology before assisted reproduction — distinct from expanded carrier screening which checks offspring recessive disease risk.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '428020000', label: 'Genetic testing for infertility' },
    faqs: [
      {
        question: 'Why do fertility doctors order Y-chromosome microdeletion (AZF) testing?',
        answer: 'Deleting AZFa or AZFb predicts extremely low odds of finding sperm surgically, saving men unnecessary testicular retrieval procedures, while AZFc often succeeds.',
      },
      {
        question: 'How does FMR1 Fragile X premutation relate to female fertility?',
        answer: 'Women carrying 55–200 CGG repeats face elevated risk of premature ovarian insufficiency and potential expansion into full Fragile X syndrome in offspring.',
      },
      {
        question: 'Why check CFTR in men with obstructive azoospermia?',
        answer: 'Subtle CFTR mutations can cause absent vas deferens with zero lung symptoms; screening partners avoids passing cystic fibrosis to children conceived via ICSI.',
      },
      {
        question: 'Does fertility genetic testing delay IVF cycles?',
        answer: 'Most panels return in 1–2 weeks, allowing timely integration right into pretreatment planning.',
      },
    ],
  },
  {
    slug: 'reproductive-genetics',
    category: 'genetic-testing',
    displayName: 'Reproductive Genetics',
    metaTitle: 'Reproductive Genetics: PGT, Carrier & Loss | Henotic',
    metaDescription:
      'End-to-end reproductive genetics linking preconception carrier checks, IVF PGT-A/M/SR guidance, POC miscarriage array & genetic counseling.',
    h1: 'Reproductive Genetics (Preconception to Post-Loss)',
    tagline: 'Coordinated genomic support across fertility, IVF & healthy pregnancy.',
    quickAnswer:
      'Reproductive genetics unites every genomic checkpoint on the journey to a healthy family — connecting preconception carrier screening, recurrent pregnancy loss POC microarray, couple karyotyping, coordination for IVF embryo testing (PGT-A/PGT-M/PGT-SR), and early prenatal options under compassionate genetic counseling.',
    clinicalIndications: [
      'Couples preparing for IVF wanting comprehensive genomic risk reduction',
      'Recurrent miscarriage workup combining POC array with parental karyotypes',
      'Carriers of known single-gene disorders planning PGT-M embryo testing',
      'Balanced translocation carriers evaluating PGT-SR structural screening',
    ],
    preparationSteps: [
      'Compile prior semen/AMH results, miscarriage histopathology, and IVF records',
      'Schedule a joint couple genetic consultation to sequence tests cleanly',
      'Ensure sterile specialized transport for any pregnancy loss POC tissue',
    ],
    sampleOrModality: 'Integrated Carrier, Cytogenetic, POC & PGT Coordination',
    reportTat: '10–21 Working Days',
    clinicalNote:
      'Full-journey reproductive specialty connecting fertility doctors, embryologists, and fetal medicine specialists. Strict PCPNDT compliance — zero sex selection.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '395557000', label: 'Reproductive genetics services' },
    faqs: [
      {
        question: 'What is the difference between PGT-A, PGT-M, and PGT-SR?',
        answer: 'PGT-A checks chromosome count (aneuploidy), PGT-M tests a known single-gene family mutation (like thalassemia), and PGT-SR screens known parental translocations.',
      },
      {
        question: 'Does PGT ever allow gender selection in India?',
        answer: 'Absolutely not. India’s PCPNDT Act strictly prohibits fetal or embryo sex selection; PGT is performed solely to prevent serious medical/chromosomal disorders.',
      },
      {
        question: 'Why test miscarriage tissue (POC) with microarray?',
        answer: 'Roughly half of early miscarriages stem from random chromosomal errors; confirming the cause brings closure and spares couples unnecessary invasive treatments.',
      },
      {
        question: 'Can we start reproductive genetics before even seeing an IVF clinic?',
        answer: 'Yes — baseline carrier screening and genetic counseling give any OB/GYN or fertility specialist a clean head start.',
      },
    ],
  },
  {
    slug: 'fetal-genetic-testing',
    category: 'genetic-testing',
    displayName: 'Fetal Genetic Testing',
    metaTitle: 'Fetal Genetic Testing for Ultrasound Anomalies | Henotic',
    metaDescription:
      'Targeted fetal genetic testing (CMA, rapid QF-PCR & trio fetal WES) investigating structural ultrasound anomalies safely under PCPNDT compliance.',
    h1: 'Fetal Genetic Testing (Anomaly Follow-Up)',
    tagline: 'Rapid molecular escalation when fetal ultrasound flags structural signs.',
    quickAnswer:
      'Fetal genetic testing specifically investigates structural findings noticed on NT, Level-2 anomaly, or growth scans — such as thickened NT (>3.5 mm), congenital heart defects, skeletal dysplasia, or brain anomalies. Coordinated on amniocentesis or CVS samples, stepwise testing pairs rapid QF-PCR, Chromosomal Microarray (CMA), and expedited Trio Fetal WES when structural anomalies persist.',
    clinicalIndications: [
      'Isolated thickened nuchal translucency (NT ≥ 3.5 mm) with normal NIPT',
      'Congenital heart, kidney, CNS, skeletal, or multiple organ anomalies on scan',
      'Severe early-onset fetal growth restriction (FGR) or hydrops fetalis',
      'Unexplained prior stillbirth or neonatal anomaly recurrence risk',
    ],
    preparationSteps: [
      'Coordinate AF/CVS collection strictly with your fetal medicine specialist',
      'Include parental EDTA blood samples when planning expedited Trio Fetal WES',
      'Attach full Level-2 ultrasound measurements & mandatory indication notes',
    ],
    sampleOrModality: 'AF / CVS + Parental Trio · QF-PCR, CMA & Fetal WES',
    reportTat: '2 Days (QF-PCR) · 10–14 Days (CMA/Rapid WES)',
    clinicalNote:
      'Distinct from routine screening NIPT — tailored specifically to decode structural fetal ultrasound findings with expedited clinical reporting and full PCPNDT compliance.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '429927006', label: 'Fetal molecular genetic testing' },
    faqs: [
      {
        question: 'If NIPT was low-risk, why did the doctor suggest fetal genetic testing after an anomaly scan?',
        answer: 'NIPT only screens major whole-chromosome trisomies. Structural defects often arise from tiny microdeletions (CMA) or single-gene changes (fetal WES) that NIPT cannot detect.',
      },
      {
        question: 'Can fetal WES be expedited during an ongoing pregnancy?',
        answer: 'Yes — rapid prenatal Trio WES prioritizes turnaround so parents and fetal medicine physicians receive timely answers within active clinical windows.',
      },
      {
        question: 'What if both QF-PCR and CMA return normal?',
        answer: 'For persistent multi-system or skeletal/brain anomalies, escalating to Trio Fetal WES adds roughly 10–30% extra diagnostic yield.',
      },
      {
        question: 'Is fetal sex ever revealed on fetal genetic reports?',
        answer: 'No — all reports follow India’s PCPNDT Act rigorously with zero sex disclosure.',
      },
    ],
  },
];
