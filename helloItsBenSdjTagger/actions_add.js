'use strict';

/******************************************
- Add Serato DJ Tags for Ben's Library
v V3.0.0
*******************************************
- HHE - Hip Hop
- JHH - Jazzy Hip Hop
- UHH - Indie/ Underground Hip Hop
- RE  - Rock
- PE  - Pop
- RGE - Reggae
- CE  - Hot garbage/ club stuff
- OSE - Old School
- YA  - Bay Area Slaps
- KPE - KPOP
- DE  - Dance
- ND  - Nu-Disco
- LE  - Latin Essentials
- DH  - Dance Hall
- AB  - Afro Beats
- WC  - Westcoast classics
- EC  - Eastcoast classics
- 80s - 80s classics
- 90s - 90s classics
- 00s - 2000s classics
- 10s - 2010s classics
- NJ - New Jack Swing
******************************************/

const defaultTags = [
    '(80s)',
    '(90s)',
    '(00s)',
    '(10s)',
    '(HHE)',
    '(JHH)', 
    '(UHH)', 
    '(RE)', 
    '(PE)',
    '(RGE)', 
    '(CE)', 
    '(OSE)',
    '(YA) (YAY AREA) (BAY AREA) (SLAPS)',
    '(KPE) (KPOP)',
    '(DE)',
    '(ND) (NuDisco)',
    '(LE) (Latin)',
    '(DH) (DanceHall)',
    '(Ab) (AfroBeats)',
    '(WC)',
    '(EC)',
    '(NJ) (New Jack) (New Jack Swing)'    
];

const escapeRegExp = function (text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const hasTagAlready = function (commentText, tagToAppend) {
    const escaped = escapeRegExp(tagToAppend.trim());
    const pattern = new RegExp(`(?:^|[^a-zA-Z0-9])${escaped}(?:$|[^a-zA-Z0-9])`, 'i');
    return pattern.test(commentText);
};

const addTag = async function (tagToAppend) {
    const list = await uitools.getSelectedTracklist().whenLoaded();

    if (!list || list.count === 0) {
        return;
    }

    const updates = [];

    list.forEach(function (selectedSong) {
        const updatePromise = (async function () {
            selectedSong.beginUpdate();
            try {
                const currentComment = await selectedSong.getCommentAsync();
                const safeComment = currentComment || '';

                if (!hasTagAlready(safeComment, tagToAppend)) {
                    const updatedComment = `${safeComment} ${tagToAppend}`.trim();
                    await selectedSong.setCommentAsync(updatedComment);
                }
            } catch (error) {
                // Skip tracks that fail to read/write comments
            } finally {
                selectedSong.endUpdate();
            }
        })();

        updates.push(updatePromise);
    });

    await Promise.all(updates);
    await list.commitAsync();
};

const toActionKey = function (tag) {
    const cleanName = tag.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    return `addTag_${cleanName}`;
};

const toMenuLabel = function (tag) {
    const firstToken = tag.trim().split(/\s+/)[0];
    const code = firstToken.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    return `Add ${code}`;
};

const seratoSubmenu = defaultTags.map(function (tag, index) {
    const actionKey = toActionKey(tag);

    actions[actionKey] = {
        title: _(toMenuLabel(tag)),
        hotkeyAble: true,
        disabled: uitools.notMediaListSelected,
        visible: window.uitools.getCanEdit,
        execute: async function () {
            await addTag(tag);
        }
    };

    return {
        action: actions[actionKey],
        order: index + 1,
        grouporder: 10
    };
});

const serato = {
    action: {
        title: _('Serato'),
        disabled: uitools.notMediaListSelected,
        visible: true,
        submenu: seratoSubmenu
    }
};

window._menuItems.editTags.action.submenu.push({
    action: serato.action,
    order: 1,
    grouporder: 10
});