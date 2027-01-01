import { describe, expect, it } from 'vitest';
import {
  HENOTIC_MAPS_URL,
  HENOTIC_PHONE,
  MASTER_PARTNERS,
  PINCODE_DIRECTORY,
  getPartnersForCity,
  selectPartnersForPseo,
} from '@/config/certified-partners';
import { getLocationsByPincode } from '@/config/locations';
import { listPartners, partnerSlug } from '@/lib/pseo/partner-coverage';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';

describe('New Verified Partner Cards (#53 updated + #127–#136 added)', () => {
  it('registers 136 unique partners across 74 unique PINs with zero leaked third-party phones/emails', () => {
    expect(MASTER_PARTNERS).toHaveLength(136);
    expect(PINCODE_DIRECTORY).toHaveLength(74);

    const ids = new Set(MASTER_PARTNERS.map((p) => p.masterId));
    expect(ids.size).toBe(136);

    const slugs = new Set(listPartners().map((p) => p.slug));
    expect(slugs.size).toBe(136);

    const forbiddenFragments = [
      'pcdiagnostics.in',
      'primacare.co.in',
      'primacarediagnosticllp',
      'nvinchurkar19',
      '28500101',
      '40161344',
      '9137580133',
      '24170101',
      '9082272679',
      '49710036',
      '8591642582',
      '7030010062',
      '25410101',
      '8591519443',
      '8779035719',
      '23000974',
      '7304160123',
      '8369750014',
      '2509840',
      '2599606',
      '7770006755',
      '8600899260',
      '765200046',
    ];

    expect(HENOTIC_PHONE).toBe('08879327184');
    for (const p of MASTER_PARTNERS) {
      expect(p.mapsUrl).toBe(HENOTIC_MAPS_URL);
      const blob = `${p.partnerName} ${p.address} ${p.modalitiesText} ${p.hours}`.toLowerCase();
      for (const frag of forbiddenFragments) {
        expect(blob, `partner #${p.masterId} leaked ${frag}`).not.toContain(frag);
      }
    }
  });

  it('matches exact modality truth table for all 11 CSV centres (no false CT on PET-CT-only centres)', () => {
    const cases: Array<{
      masterId: number;
      pincode: string;
      include: string[];
      exclude: string[];
      mriTesla?: string;
    }> = [
      {
        masterId: 53,
        pincode: '400059',
        include: ['mri-scan', 'ct-scan', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['pet-ct'],
      },
      {
        masterId: 127,
        pincode: '400015',
        include: ['ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['mri-scan', 'ct-scan', 'pet-ct'],
      },
      {
        masterId: 128,
        pincode: '400013',
        include: ['ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['mri-scan', 'ct-scan', 'pet-ct'],
      },
      {
        masterId: 129,
        pincode: '444203',
        include: ['ct-scan'],
        exclude: ['mri-scan', 'pet-ct', 'ultrasound', 'blood-test'],
      },
      {
        masterId: 130,
        pincode: '400607',
        include: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: [],
      },
      {
        masterId: 131,
        pincode: '400008',
        include: ['mri-scan', 'ct-scan', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['pet-ct'],
      },
      {
        masterId: 132,
        pincode: '400605',
        include: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', '2d-echo', 'blood-test'],
        exclude: ['neuro'],
      },
      {
        masterId: 133,
        pincode: '401105',
        include: ['mri-scan', 'ct-scan', 'ultrasound', '2d-echo', 'blood-test'],
        exclude: ['pet-ct', 'neuro'],
      },
      {
        masterId: 134,
        pincode: '400014',
        include: ['pet-ct', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['mri-scan', 'ct-scan'],
      },
      {
        masterId: 135,
        pincode: '422002',
        include: ['mri-scan', 'ct-scan', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['pet-ct'],
      },
      {
        masterId: 136,
        pincode: '411009',
        include: ['mri-scan', 'ct-scan', 'mammography', 'ultrasound', '2d-echo', 'neuro', 'blood-test'],
        exclude: ['pet-ct'],
        mriTesla: '3.0T',
      },
    ];

    const records = listPartners();
    for (const c of cases) {
      const p = MASTER_PARTNERS.find((m) => m.masterId === c.masterId);
      expect(p, `partner #${c.masterId}`).toBeDefined();
      expect(p!.pincode).toBe(c.pincode);
      for (const inc of c.include) {
        expect(p!.serviceCategories, `#${c.masterId} should include ${inc}`).toContain(inc);
      }
      for (const exc of c.exclude) {
        expect(p!.serviceCategories, `#${c.masterId} should exclude ${exc}`).not.toContain(exc);
      }
      if (c.mriTesla) {
        const rec = records.find((r) => r.masterId === c.masterId);
        expect(rec?.equipment.mriTesla).toBe(c.mriTesla);
      }
    }

    // Confirm #53 slug preserved and PET-CT-only existing partners no longer falsely claim standalone CT
    const p53 = MASTER_PARTNERS.find((m) => m.masterId === 53)!;
    expect(partnerSlug(p53)).toBe('pc-diagnostics-marol-andheri-east-400059');
    const jeeyo = MASTER_PARTNERS.find((m) => m.masterId === 29)!;
    expect(jeeyo.serviceCategories).toContain('pet-ct');
    expect(jeeyo.serviceCategories).not.toContain('ct-scan');
    const starPet = MASTER_PARTNERS.find((m) => m.masterId === 73)!;
    expect(starPet.serviceCategories).toContain('pet-ct');
    expect(starPet.serviceCategories).not.toContain('ct-scan');
  });

  it('matches strict PINs including dual-PIN localities, city hubs, and partners.xml sitemap', () => {
    const dadarPet = selectPartnersForPseo({
      serviceSlug: 'pet-ct',
      regionSlug: 'south-mumbai',
      locationSlug: 'dadar',
      pincode: '400014 / 400028',
      strictPincodeOnly: true,
    });
    expect(dadarPet.map((m) => m.partner.masterId)).toContain(134);

    const bhayandarMri = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'thane',
      locationSlug: 'bhayandar',
      pincode: '401101 / 401105',
      strictPincodeOnly: true,
    });
    expect(bhayandarMri.map((m) => m.partner.masterId)).toContain(133);

    const kalwaPet = selectPartnersForPseo({
      serviceSlug: 'pet-ct',
      regionSlug: 'thane',
      locationSlug: 'kalwa',
      pincode: '400605',
      strictPincodeOnly: true,
    });
    expect(kalwaPet.map((m) => m.partner.masterId)).toContain(132);

    const sewriEcho = selectPartnersForPseo({
      serviceSlug: '2d-echo',
      regionSlug: 'south-mumbai',
      locationSlug: 'sewri',
      pincode: '400015',
      strictPincodeOnly: true,
    });
    expect(sewriEcho.map((m) => m.partner.masterId)).toContain(127);

    const sewriMri = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'south-mumbai',
      locationSlug: 'sewri',
      pincode: '400015',
      strictPincodeOnly: true,
    });
    expect(sewriMri).toEqual([]);

    const parelEeg = selectPartnersForPseo({
      serviceSlug: 'eeg-test',
      regionSlug: 'south-mumbai',
      locationSlug: 'lower-parel',
      pincode: '400013',
      strictPincodeOnly: true,
    });
    expect(parelEeg.map((m) => m.partner.masterId)).toContain(128);

    const parelMri = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'south-mumbai',
      locationSlug: 'lower-parel',
      pincode: '400013',
      strictPincodeOnly: true,
    });
    expect(parelMri).toEqual([]);

    const puneSataraMammo = selectPartnersForPseo({
      serviceSlug: 'mammography',
      regionSlug: 'pune',
      pincode: '411009',
      strictPincodeOnly: true,
    });
    expect(puneSataraMammo.map((m) => m.partner.masterId)).toContain(136);

    const puneSataraMri = selectPartnersForPseo({
      serviceSlug: 'mri-scan',
      regionSlug: 'pune',
      pincode: '411009',
      strictPincodeOnly: true,
    });
    expect(puneSataraMri.map((m) => m.partner.masterId)).toContain(136);

    // City hub & multi-PIN reverse lookup
    expect(getPartnersForCity('mira-bhayandar').partners.map((p) => p.masterId)).toContain(133);
    expect(getLocationsByPincode('400014').map((l) => l.slug)).toContain('dadar');
    expect(getLocationsByPincode('401105').map((l) => l.slug)).toContain('bhayandar');

    // partners.xml contains all 10 new partner slugs + updated #53
    const xml = buildSitemapShardXml('partners.xml') || '';
    for (const id of [53, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136]) {
      const p = MASTER_PARTNERS.find((m) => m.masterId === id)!;
      expect(xml, `partners.xml missing #${id}`).toContain(`/partners/${partnerSlug(p)}`);
    }
  });
});
