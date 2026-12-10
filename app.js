const BASE_DATA_URL = "./forms/MEDIA/";
const FORM_TITLES = Object.freeze({
  "i-want-my-super-paid-into-media-super.pdf": "i want my super paid into media super",
  "binding-death-nomination.pdf": "binding death nomination",
  "i-want-insurance-cover.pdf": "i want insurance cover",
  "change-my-insurance-industry-super.pdf": "change my insurance industry super",
  "application-increase-cover-due-to-life-event.pdf": "application increase cover due to life event",
  "application-transfer-existing-insurance-cover.pdf": "application transfer existing insurance cover",
  "investment-choice.pdf": "investment choice",
  "change-of-details.pdf": "change of details",
  "salary-sacrifice.pdf": "salary sacrifice",
  "join-industry.pdf": "join industry",
  "combine-your-super.pdf": "combine your super",
  "super-withdrawal-form.pdf": "super withdrawal form"
});
const FORM_MAPS = Object.freeze({
  "i-want-my-super-paid-into-media-super.pdf": {
    "Member number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "TFN1": "tfn1",
    "TFN2": "tfn2",
    "TFN3": "tfn3"
  },
  "binding-death-nomination.pdf": {
    "Member number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile": "mob",
    "Email address": "eml",
    "Street Name": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc"
  },
  "i-want-insurance-cover.pdf": {
    "Member number": "m",
    "First names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "Mobile": "mob",
    "Email address": "eml",
    "Street name": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Postal Street name": "postalAddr",
    "Postal Suburb/town": "postalSub",
    "Postal State": "postalSt",
    "Postal Postcode": "postalPc"
  },
  "change-my-insurance-industry-super.pdf": {
    "Member Number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile1": "mob",
    "Email address": "eml",
    "Street Number": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Suburb/town 2": "postalSub",
    "State 2": "postalSt",
    "Postcode 2": "postalPc",
    "Street Number 2": "postalAddr"
  },
  "application-increase-cover-due-to-life-event.pdf": {
    "Media Super member number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile1": "mob",
    "Email address": "eml",
    "Street Number": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Postal Street Number": "postalAddr",
    "Postal Suburb/town": "postalSub",
    "Postal State": "postalSt",
    "Postal Postcode": "postalPc"
  },
  "application-transfer-existing-insurance-cover.pdf": {
    "Media Super member number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile1": "mob",
    "Email address": "eml",
    "Street Number": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Suburb/town 2": "postalSub",
    "State 2": "postalSt",
    "Postcode 2": "postalPc",
    "Street Number 2": "postalAddr"
  },
  "investment-choice.pdf": {
    "Member Number": "m",
    "First name": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "Telephone mobile": "mob",
    "Email address": "eml",
    "street name": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "street name postal": "postalAddr",
    "Suburb/town postal": "postalSub",
    "State postal": "postalSt",
    "Postcode postal": "postalPc"
  },
  "change-of-details.pdf": {
    "Cbus member number": "m",
    "First names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Residential address": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "TFN1": "tfn1",
    "TFN2": "tfn2",
    "TFN3": "tfn3"
  },
  "salary-sacrifice.pdf": {
    "Cbus member number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Residential address": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Postal address if different": "postalAddr",
    "Suburb/town 2": "postalSub",
    "State 2": "postalSt",
    "Postcode 2": "postalPc"
  },
  "join-industry.pdf": {
    "MEMBER number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile1": "mob",
    "Email address": "eml",
    "Street Number and Name": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Postal address street": "postalAddr",
    "Postal Suburb/town": "postalSub",
    "Postal State": "postalSt",
    "Postal Postcode": "postalPc",
    "TFN1": "tfn1",
    "TFN2": "tfn2",
    "TFN3": "tfn3"
  },
  "combine-your-super.pdf": {
    "Combine Form Membership or acount number": "m",
    "Given names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "mobile1": "mob",
    "Email Address": "eml",
    "Street Number": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "TFN1": "tfn1",
    "TFN2": "tfn2",
    "TFN3": "tfn3"
  },
  "super-withdrawal-form.pdf": {
    "Member number": "m",
    "First names": "gn",
    "Family name": "fn",
    "Date of birth day": "dobD",
    "Date of birth month": "dobM",
    "Date of birth year": "dobY",
    "Telephone home": "homeArea",
    "Telephone home1": "homeFirst",
    "Telephone home2": "homeLast",
    "Telephone mobile": "mob",
    "Email address": "eml",
    "Street Number": "addr",
    "Suburb/town": "sub",
    "State": "st",
    "Postcode": "pc",
    "Postal Address if different": "postalAddr",
    "Suburb/town 2": "postalSub",
    "State 2": "postalSt",
    "Postcode 2": "postalPc",
    "TFN1": "tfn1",
    "TFN2": "tfn2",
    "TFN3": "tfn3"
  }
});
const FORM_CHOICES = Object.freeze({
  "i-want-my-super-paid-into-media-super.pdf": {
    "Title": "title"
  },
  "binding-death-nomination.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "i-want-insurance-cover.pdf": {},
  "change-my-insurance-industry-super.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "application-increase-cover-due-to-life-event.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "application-transfer-existing-insurance-cover.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "investment-choice.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "change-of-details.pdf": {
    "Gender": "gender"
  },
  "salary-sacrifice.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "join-industry.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "combine-your-super.pdf": {
    "Title": "title",
    "Gender": "gender"
  },
  "super-withdrawal-form.pdf": {
    "Title": "title",
    "Gender": "gender"
  }
});
    // Toggle panel view helper
    function switchInputMode(mode) {
        const manualBtn = document.getElementById('mode-manual');
        const importBtn = document.getElementById('mode-import');
        const importPanel = document.getElementById('import-panel');
        
        if (mode === 'manual') {
            manualBtn.classList.add('active');
            importBtn.classList.remove('active');
            importPanel.style.display = 'none';
        } else {
            importBtn.classList.add('active');
            manualBtn.classList.remove('active');
            importPanel.style.display = 'block';
        }
    }

    // ---------- Salesforce paste parser (privacy-safe: no network calls) ----------
    // Parser revision: v4-collapsed-address-boundary
    // PDF checkbox revision: v7-acrobat-disable-needappearances
    const SALESFORCE_FIELD_BOUNDARY = [
        'Account Name', 'Preferred Name', 'Member Segment', 'Brand Identifier', 'Brand',
        'Account Owner', 'Member Account Number', 'Member Number', 'Birthdate', 'Age',
        'Date of Death', 'Gender', 'Email Opt Out', 'Direct Mail Opt Out', 'Email',
        'Phone', 'Mobile', 'Occupation Code', 'Occupation Code 2',
        'Referred to Cbus / IA Practice', 'Registered Address', 'Residential Address',
        'Postal Address'
    ];

    function normalizeSalesforceText(text) {
        return String(text || '')
            .replace(/\r\n?/g, '\n')
            .replace(/[\u00A0\u2007\u202F]/g, ' ')
            .replace(/[ \t]+/g, ' ')
            .trim();
    }

    function setValue(id, value) {
        if (value === undefined || value === null) return false;
        const clean = String(value).trim();
        if (!clean) return false;
        const el = document.getElementById(id);
        if (!el) return false;
        el.value = clean;
        return true;
    }

    function normalizeAuPhone(value, kind) {
        let digits = String(value || '').replace(/\D/g, '');
        if (digits.startsWith('61') && (digits.length === 11 || digits.length === 10)) {
            digits = '0' + digits.slice(2);
        }
        if (kind === 'mobile') return /^04\d{8}$/.test(digits) ? digits : '';
        if (kind === 'landline') return /^0[2378]\d{8}$/.test(digits) ? digits : '';
        return digits;
    }

    function parseDobToIso(value) {
        const m = String(value || '').match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
        if (!m) return '';
        const day = Number(m[1]);
        const month = Number(m[2]);
        const year = Number(m[3]);
        const dt = new Date(year, month - 1, day);
        // Reject rollovers such as 31/02/1989 rather than silently changing the date.
        if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) return '';
        return `${String(year).padStart(4,'0')}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    }

    function cleanAddressText(value) {
        return String(value || '')
            .replace(/\bAUSTRALIA\b/ig, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Resolves common Australian street / suburb / state / postcode structures.
    function parseAddressBlock(blockText) {
        if (!blockText) return null;

        // Keep Salesforce line breaks for as long as possible. In the Salesforce UI the
        // street is commonly on one line and suburb/state/postcode on the next.
        const lines = String(blockText)
            .replace(/\r\n?/g, '\n')
            .split('\n')
            .map(v => cleanAddressText(v))
            .filter(Boolean);

        const normalizedBlock = cleanAddressText(blockText);
        if (!normalizedBlock) return null;

        let state = '';
        let postcode = '';
        let suburb = '';
        let streetAddr = '';

        // First preference: preserve the line structure Salesforce gives us.
        // Example:
        //   12 Example Street
        //   Brisbane QLD 4000
        if (lines.length >= 2) {
            const last = lines[lines.length - 1];
            const locality = last.match(/^(.*?)\s+\b(QLD|NSW|VIC|WA|SA|TAS|ACT|NT)\s+(\d{4})\b$/i);
            if (locality) {
                suburb = locality[1].trim();
                state = locality[2].toUpperCase();
                postcode = locality[3];
                streetAddr = lines.slice(0, -1).join(' ').trim();
                if (streetAddr && suburb) return { streetAddr, suburb, state, postcode };
            }
        }

        // Otherwise parse the flattened one-line form. Anchor state/postcode at the end
        // and then split the street from the suburb using a broad Australian street-type list.
        let beforeState = normalizedBlock;
        const statePostcodeMatch = normalizedBlock.match(/\b(QLD|NSW|VIC|WA|SA|TAS|ACT|NT)\s+(\d{4})\b/i);
        if (statePostcodeMatch) {
            state = statePostcodeMatch[1].toUpperCase();
            postcode = statePostcodeMatch[2];
            beforeState = normalizedBlock.slice(0, statePostcodeMatch.index).trim();
        }

        const poBoxMatch = beforeState.match(/^(P\s*\.?O\s*\.?\s*Box|GPO\s*Box|Locked\s*Bag|Private\s*Bag)\s+([A-Z0-9-]+)\b/i);
        if (poBoxMatch) {
            const end = poBoxMatch[0].length;
            streetAddr = beforeState.slice(0, end).trim();
            suburb = beforeState.slice(end).trim();
            return { streetAddr, suburb, state, postcode };
        }

        // Salesforce can remove every separator from copied rich-text addresses, e.g.
        // "78 Randall RoadWYNNUM WEST QLD 4178". So the street suffix may be
        // immediately followed by the first capital of the suburb.
        const streetTypes = 'Alley|Ally|Arcade|Arc|Avenue|Ave|Boulevard|Bvd|Blvd|Brace|Br|Bypass|Bypa|Causeway|Cswy|Circuit|Cct|Close|Cl|Concourse|Con|Court|Ct|Crescent|Cres|Crest|Crst|Drive|Dr|Entrance|Ent|Esplanade|Esp|Expressway|Exp|Freeway|Fwy|Glade|Glde|Glen|Gln|Grove|Gr|Highway|Hwy|Lane|Ln|Link|Lk|Loop|Mall|Mews|Motorway|Mwy|Parade|Pde|Parkway|Pkwy|Passage|Psge|Place|Pl|Promenade|Prom|Quay|Qy|Ramble|Retreat|Rtt|Ridge|Rdge|Rise|Road|Rd|Square|Sq|Street|St|Terrace|Tce|Track|Trk|Trail|Trl|View|Vw|Walk|Way|Wharf|Whrf';

        let suffixMatch = beforeState.match(new RegExp('\\\\b(' + streetTypes + ')\\\\b', 'i'));

        // Collapsed Salesforce form: recognised street type directly followed by suburb.
        if (!suffixMatch) {
            suffixMatch = beforeState.match(new RegExp('\\\\b(' + streetTypes + ')(?=[A-Z])'));
        }

        if (suffixMatch) {
            const end = suffixMatch.index + suffixMatch[0].length;
            streetAddr = beforeState.slice(0, end).trim();
            suburb = beforeState.slice(end).trim();
        } else if (lines.length >= 2) {
            // Line-based fallback for unusual street types.
            streetAddr = lines[0];
            suburb = lines.slice(1).join(' ')
                .replace(/\b(QLD|NSW|VIC|WA|SA|TAS|ACT|NT)\s+\d{4}\b/i, '')
                .trim();
        } else {
            // Do not invent a suburb boundary when Salesforce supplied an unknown one-line
            // address. Keep the address intact rather than putting text in the wrong fields.
            streetAddr = beforeState;
        }

        return { streetAddr, suburb, state, postcode };
    }

    function extractAddressSection(text, label, nextLabels) {
        const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
        const next = nextLabels.map(v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*')).join('|');
        const re = new RegExp(escaped + '\\s*[:\\-]?\\s*([\\s\\S]*?)(?=' + next + '|$)', 'i');
        const m = text.match(re);
        return m ? m[1].trim() : '';
    }

    function parsePastedText() {
        const rawText = normalizeSalesforceText(document.getElementById('paste-box').value || '');
        if (!rawText) return;

        const parsed = new Set();
        const warnings = [];
        const mark = (id, value) => { if (setValue(id, value)) parsed.add(id); };

        // Account Name contains the Salesforce title. Capture it instead of discarding it.
        const nameMatch = rawText.match(/Account\s*Name\s*[:\-]?\s*((?:(?:Mr|Mrs|Miss|Ms|Other)\.?\s+)?[\s\S]*?)(?=\s*(?:Preferred\s*Name|Member\s*Segment|Brand(?:\s*Identifier)?|Account\s*Owner|Member\s*Account\s*Number|Birthdate|Age|Date\s*of\s*Death|Gender|Email|Phone|Mobile|Occupation\s*Code|Registered\s*Address|Postal\s*Address|$))/i);
        if (nameMatch) {
            let fullName = nameMatch[1].replace(/\s+/g, ' ').trim();
            const titleMatch = fullName.match(/^(Mr|Mrs|Miss|Ms|Other)\.?\b/i);
            if (titleMatch) {
                const title = titleMatch[1].replace(/^mr$/i, 'Mr').replace(/^mrs$/i, 'Mrs').replace(/^miss$/i, 'Miss').replace(/^ms$/i, 'Ms').replace(/^other$/i, 'Other');
                mark('title', title);
                fullName = fullName.slice(titleMatch[0].length).trim();
            }
            const parts = fullName.split(/\s+/).filter(Boolean);
            if (parts.length > 1) {
                mark('fn', parts.pop());
                mark('gn', parts.join(' '));
            } else if (parts.length === 1) {
                mark('gn', parts[0]);
            }
        }

        const genderMatch = rawText.match(/Gender\s*[:\-]?\s*(Male|Female)(?=\s*(?:Email\s*Opt\s*Out|Direct\s*Mail\s*Opt\s*out|Brand|Account|Member|Registered\s*Address|Postal\s*Address|Occupation\s*Code|$))/i);
        if (genderMatch) mark('gender', /^male$/i.test(genderMatch[1]) ? 'Male' : 'Female');

        const memberNoMatch = rawText.match(/(?:Member\s*Account\s*Number|Member\s*Number)\s*[:\-]?\s*(\d{5,15})/i);
        if (memberNoMatch) mark('m_no', memberNoMatch[1]);

        const birthdateMatch = rawText.match(/(?:Birthdate|Date\s*of\s*Birth)\s*[:\-]?\s*(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4})/i);
        if (birthdateMatch) {
            const iso = parseDobToIso(birthdateMatch[1]);
            if (iso) mark('dob', iso); else warnings.push('DOB looked invalid and was not populated');
        }

        // Lazy domain match + Salesforce field-boundary lookahead prevents hotmail.comAge-style bleed.
        const emailMatch = rawText.match(/Email\s*[:\-]?\s*([A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,24}?)(?=\s*(?:Age|Mobile|Phone|Home\s*Phone|Registered\s*Address|Residential\s*Address|Postal\s*Address|Tax\s*File\s*Number|TFN|Member|Brand|Preferred|Account|$))/i);
        if (emailMatch) mark('eml', emailMatch[1]);
        else {
            const standaloneEmail = rawText.match(/\b[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,24}\b/i);
            if (standaloneEmail) mark('eml', standaloneEmail[0]);
        }

        const mobileLabel = rawText.match(/Mobile(?:\s*Phone)?\s*[:\-]?\s*((?:\+?61|0)?[\d ()\-]{8,16})/i);
        if (mobileLabel) {
            const mobile = normalizeAuPhone(mobileLabel[1], 'mobile');
            if (mobile) mark('mob', mobile);
        }
        if (!document.getElementById('mob').value) {
            const m = rawText.match(/(?:\+?61[\s()-]*4|04)[\s()\-]*\d{2}[\s()\-]*\d{3}[\s()\-]*\d{3}/);
            if (m) mark('mob', normalizeAuPhone(m[0], 'mobile'));
        }

        const homeLabel = rawText.match(/(?:Home\s*Phone|Telephone\s*Home|Phone)\s*[:\-]?\s*((?:\+?61|0)?[\d ()\-]{8,16})/i);
        if (homeLabel) {
            const home = normalizeAuPhone(homeLabel[1], 'landline');
            if (home) mark('tel_home', home);
        }

        // TFN is manual-entry only. Salesforce pasted data never populates it.

        const regBlock = extractAddressSection(rawText, 'Registered Address', ['Postal Address', 'Email', 'Phone', 'Mobile', 'Occupation Code', 'Occupation Code 2']);
        const residentialBlock = regBlock || extractAddressSection(rawText, 'Residential Address', ['Postal Address', 'Email', 'Phone', 'Mobile', 'Occupation Code', 'Occupation Code 2']);
        if (residentialBlock) {
            const p = parseAddressBlock(residentialBlock);
            if (p) {
                mark('addr', p.streetAddr); mark('sub', p.suburb); mark('pc', p.postcode);
                if (p.state) { document.getElementById('st').value = p.state; parsed.add('st'); }
            }
        }

        const postalBlock = extractAddressSection(rawText, 'Postal Address', ['Email', 'Phone', 'Mobile', 'Occupation Code', 'Occupation Code 2']);
        if (postalBlock) {
            const p = parseAddressBlock(postalBlock);
            if (p) {
                mark('postal_addr', p.streetAddr); mark('postal_sub', p.suburb); mark('postal_pc', p.postcode);
                if (p.state) { document.getElementById('postal_st').value = p.state; parsed.add('postal_st'); }
            }
        }

        const status = document.getElementById('status');
        const friendly = {
            m_no:'member number', title:'title', gender:'gender', gn:'given name', fn:'family name', dob:'DOB', tfn:'TFN', mob:'mobile', tel_home:'home phone', eml:'email',
            addr:'residential address', sub:'residential suburb', st:'residential state', pc:'residential postcode',
            postal_addr:'postal address', postal_sub:'postal suburb', postal_st:'postal state', postal_pc:'postal postcode'
        };
        const found = Array.from(parsed).map(id => friendly[id] || id);
        status.style.color = warnings.length ? '#9a6700' : 'var(--cbus)';
        status.innerText = `Parsed ${found.length} fields${warnings.length ? ' — ' + warnings.join('; ') : '. Please review before generating.'}`;
    }

    function clearAllFields() {
        const fieldsToClear = [
            'm_no', 'title', 'gender', 'gn', 'fn', 'dob', 'tfn', 'mob', 'tel_home', 'eml',
            'addr', 'sub', 'pc', 'postal_addr', 'postal_sub', 'postal_pc',
        ];
        fieldsToClear.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
        });
        
        const st = document.getElementById('st');
        if (st) st.selectedIndex = 0;
        
        const postalSt = document.getElementById('postal_st');
        if (postalSt) postalSt.selectedIndex = 0;
        
        const checkboxes = document.querySelectorAll('#formList input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = false);
        
        const status = document.getElementById('status');
        if (status) {
            status.style.color = "var(--cbus)";
            status.innerText = "Ready.";
        }
        
        const pasteBox = document.getElementById('paste-box');
        if (pasteBox) pasteBox.value = "";
        
        const diagBox = document.getElementById('diagnostic-box');
        if (diagBox) {
            diagBox.style.display = "none";
            diagBox.innerHTML = "";
        }
    }


function selectWidgetChoice(field, wanted) {
  if (!(field instanceof PDFLib.PDFCheckBox) || !wanted) return;
  const widgets = field.acroField.getWidgets();
  const selected = widgets.find(widget => widget.getOnValue()?.decodeText().toLowerCase() === wanted.toLowerCase())?.getOnValue();
  if (!selected) throw new Error("Choice unavailable in " + field.getName());
  const off = PDFLib.PDFName.of("Off");
  for (const widget of widgets) {
    const state = widget.getOnValue()?.decodeText().toLowerCase() === wanted.toLowerCase() ? selected : off;
    widget.setAppearanceState(state);
    widget.dict.set(PDFLib.PDFName.of("AS"), state);
  }
  try { field.acroField.setValue(selected); } catch (_) {}
  field.acroField.dict.set(PDFLib.PDFName.of("V"), selected);
}

function memberValues() {
  const value = id => document.getElementById(id).value.trim();
  const date = value("dob").split("-");
  const home = value("tel_home").replace(/\D/g, "");
  const tfn = value("tfn").replace(/\D/g, "");
  return {
    m:value("m_no"),gn:value("gn"),fn:value("fn"),title:value("title"),gender:value("gender"),
    dobD:date[2] || "",dobM:date[1] || "",dobY:date[0] || "",
    homeArea:home.length === 10 ? home.slice(0,2) : "",
    homeFirst:home.length === 10 ? home.slice(2,6) : home.length === 8 ? home.slice(0,4) : "",
    homeLast:home.length === 10 ? home.slice(6) : home.length === 8 ? home.slice(4) : "",
    mob:value("mob").replace(/\D/g, ""),eml:value("eml"),
    addr:value("addr"),sub:value("sub"),st:value("st"),pc:value("pc"),
    postalAddr:value("postal_addr"),postalSub:value("postal_sub"),
    postalSt:value("postal_st"),postalPc:value("postal_pc"),
    tfn1:tfn.length === 9 ? tfn.slice(0,3) : "",
    tfn2:tfn.length === 9 ? tfn.slice(3,6) : "",
    tfn3:tfn.length === 9 ? tfn.slice(6) : ""
  };
}


// Signing dates use the Brisbane calendar date at generation. Only member declaration
// dates are filled; employer-use and historical application dates remain untouched.
const SIGN_DATE_FIELDS = Object.freeze({
  "i-want-my-super-paid-into-media-super.pdf": ["Signature date DD", "Signature date MM", "Signature date YY"],
  "investment-choice.pdf": ["Member day", "Member month", "Member year"],
  "salary-sacrifice.pdf": ["Member declaration date DD", "Member declaration date MM", "Member declaration date YY"]
});
// Coordinates are in PDF points, measured on the current A4 forms. These PDFs
// print the signing date boxes but do not expose AcroForm fields for them.
const SIGN_DATE_OVERLAYS = Object.freeze({
  "binding-death-nomination.pdf": { page: 3, x: 401, y: 477 },
  "i-want-insurance-cover.pdf": { page: 1, x: 394, y: 196 },
  "change-my-insurance-industry-super.pdf": { page: 7, x: 394, y: 170 },
  "application-increase-cover-due-to-life-event.pdf": { page: 3, x: 400, y: 196 },
  "application-transfer-existing-insurance-cover.pdf": { page: 3, x: 397, y: 162 },
  "change-of-details.pdf": { page: 3, x: 394, y: 200 },
  "join-industry.pdf": { page: 3, x: 391, y: 425 },
  "combine-your-super.pdf": { page: 6, x: 394, y: 260 },
  "super-withdrawal-form.pdf": { page: 5, x: 394, y: 562 }
});
function signingDate() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Brisbane", day: "2-digit", month: "2-digit", year: "numeric"
  }).formatToParts(new Date()).map(part => [part.type, part.value]));
  return [parts.day, parts.month, parts.year.slice(-2)];
}
async function addSigningDate(pdf, fileName, dateParts) {
  const fields = SIGN_DATE_FIELDS[fileName];
  if (fields) {
    const form = pdf.getForm();
    fields.forEach((name, i) => form.getTextField(name).setText(dateParts[i]));
    form.updateFieldAppearances();
    return;
  }
  const placement = SIGN_DATE_OVERLAYS[fileName];
  if (!placement) return;
  const page = pdf.getPages()[placement.page];
  const font = await pdf.embedFont(PDFLib.StandardFonts.Helvetica);
  const digits = (dateParts[0] + dateParts[1] + dateParts[2]).split("");
  [0, 14, 36, 50, 98, 112].forEach((offset, i) => {
    const x = placement.x + offset;
    page.drawRectangle({ x, y: placement.y - 2, width: 12, height: 12, color: PDFLib.rgb(1, 1, 1) });
    page.drawText(digits[i], { x: x + 4, y: placement.y, size: 8.5, font, color: PDFLib.rgb(0, 0, 0) });
  });
}

async function generateOne(fileName, values, dateParts = signingDate()) {
  const response = await fetch(BASE_DATA_URL + fileName);
  if (!response.ok) throw new Error("PDF unavailable: " + fileName);
  const pdf = await PDFLib.PDFDocument.load(await response.arrayBuffer());
  const form = pdf.getForm();
  for (const [fieldName, key] of Object.entries(FORM_MAPS[fileName])) {
    const text = values[key];
    if (!text) continue;
    const field = form.getTextField(fieldName);
    field.setText(key === "eml" ? text : text.toUpperCase());
  }
  form.updateFieldAppearances();
  await addSigningDate(pdf, fileName, dateParts);
  for (const [fieldName,key] of Object.entries(FORM_CHOICES[fileName] || {})) {
    if (values[key]) selectWidgetChoice(form.getCheckBox(fieldName),values[key]);
  }
  if (form.acroForm) form.acroForm.dict.set(PDFLib.PDFName.of("NeedAppearances"),PDFLib.PDFBool.False);
  return pdf.save();
}

async function runBatchProcessing() {
  const selected = [...document.querySelectorAll('#formList input:checked')].map(item => item.value);
  const status = document.getElementById("status");
  if (!selected.length) { status.textContent = "Select at least one form."; return; }
  const values = memberValues();
  const dateParts = signingDate();
  let completed = 0;
  const failed = [];
  for (const fileName of selected) {
    try {
      status.textContent = "Preparing " + FORM_TITLES[fileName] + "...";
      const bytes = await generateOne(fileName,values,dateParts);
      const url = URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
      const link = document.createElement("a");
      link.href = url;
      link.download = [values.m,[values.gn,values.fn].filter(Boolean).join(" "),FORM_TITLES[fileName]].filter(Boolean).join(" - ") + ".pdf";
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url),60000);
      completed++;
    } catch (error) { failed.push(FORM_TITLES[fileName] + ": " + error.message); }
  }
  status.style.color = failed.length ? "#9a6700" : "var(--cbus)";
  status.textContent = completed + " form(s) generated." + (failed.length ? " Failed: " + failed.join("; ") : "");
}
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("mode-manual").addEventListener("click", () => switchInputMode("manual"));
  document.getElementById("mode-import").addEventListener("click", () => switchInputMode("import"));
  document.getElementById("parse-data").addEventListener("click", parsePastedText);
  document.getElementById("clear-fields").addEventListener("click", clearAllFields);
  document.getElementById("clear-fields-bottom").addEventListener("click", clearAllFields);
  document.getElementById("generate-forms").addEventListener("click", runBatchProcessing);
});
