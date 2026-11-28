// ************ Save stuff ************
const SAVE_SLOT_COUNT = 3;

function getSaveSlotKey(slot) {
    return getModID() + "_slot" + slot;
}

function getSlotInfo(slot) {
    try {
        const raw = localStorage.getItem(getSaveSlotKey(slot));
        if (!raw) return null;
        const info = JSON.parse(raw);
        if (!info || !info.save) return null;
        return info;
    } catch (e) {
        return null;
    }
}

function saveToSlot(slot) {
    if (!player) return;

    NaNcheck(player);
    if (NaNalert) {
        if (!confirm("检测到 NaN 数据，是否仍要保存？")) return;
    }

    const slotKey = getSaveSlotKey(slot);

    // 读取已有名称（覆盖时保留）
    let existingName = "";
    const existing = getSlotInfo(slot);
    if (existing && typeof existing.name === 'string') existingName = existing.name;

    // 覆盖确认
    if (localStorage.getItem(slotKey)) {
        if (!confirm("槽位 " + slot + " 已有存档，确定要覆盖吗？此操作不可恢复！")) return;
    }

    const data = {
        save: utf8_to_b64(JSON.stringify(player)),
        time: Date.now(),
        version: (typeof VERSION !== 'undefined' && VERSION.withoutName) ? VERSION.withoutName : '',
        name: existingName
    };

    try {
        localStorage.setItem(slotKey, JSON.stringify(data));
        doPopup("info", "已保存到槽位 " + slot, "💾", 2, "#00ff00");
    } catch (e) {
        alert("保存失败：" + e.message);
    }
}

function renameSlot(slot) {
    const info = getSlotInfo(slot);
    if (!info) {
        alert("槽位 " + slot + " 为空，无法重命名！");
        return;
    }
    const newName = prompt("请输入槽位 " + slot + " 的新名称（留空可清除名称）：", info.name || "");
    if (newName === null) return; // 取消
    info.name = String(newName).trim().slice(0, 30);
    try {
        localStorage.setItem(getSaveSlotKey(slot), JSON.stringify(info));
        doPopup("info", "槽位 " + slot + " 已重命名", "✏️", 2, "#00aaff");
    } catch (e) {
        alert("重命名失败：" + e.message);
    }
}

function loadFromSlot(slot) {
    const info = getSlotInfo(slot);
    if (!info) {
        alert("槽位 " + slot + " 为空！");
        return;
    }
    if (!confirm("确定要从槽位 " + slot + " 加载吗？当前游戏进度将会丢失！\n（建议先保存当前进度）")) return;
    try {
        const decoded = b64_to_utf8(info.save);
        const tempPlr = Object.assign(getStartplayer(), JSON.parse(decoded));
        window.player = tempPlr;
        player = window.player;
        player.versionType = modInfo.id;
        fixSave();
        versionCheck();
        NaNcheck(player);
        save();
        window.location.reload();
    } catch (e) {
        console.error("加载失败", e);
        alert("加载失败：" + e.message);
    }
}

function exportSlot(slot) {
    const info = getSlotInfo(slot);
    if (!info) {
        alert("槽位 " + slot + " 为空！");
        return;
    }
    const el = document.createElement("textarea");
    el.value = info.save;
    document.body.appendChild(el);
    el.select();
    el.setSelectionRange(0, 99999);
    document.execCommand("copy");
    document.body.removeChild(el);
    doPopup("info", "槽位 " + slot + " 已导出到剪贴板", "📋", 2, "#00aaff");
}

function importToSlot(slot) {
    const imported = prompt("请粘贴要导入到槽位 " + slot + " 的存档：");
    if (imported === null || imported === undefined) return;
    const cleaned = String(imported).replace(/\s/g, '');
    if (cleaned.trim() === "") {
        alert("你没有输入任何内容！");
        return;
    }
    try {
        const decoded = b64_to_utf8(cleaned);
        const tempPlr = JSON.parse(decoded);
        if (tempPlr.versionType && tempPlr.versionType !== modInfo.id) {
            if (!confirm("这个存档似乎来自其他模组！确定要导入吗？")) return;
        }

        let existingName = "";
        const existing = getSlotInfo(slot);
        if (existing && typeof existing.name === 'string') existingName = existing.name;

        const info = {
            save: cleaned,
            time: Date.now(),
            version: tempPlr.version || '?',
            name: existingName
        };
        localStorage.setItem(getSaveSlotKey(slot), JSON.stringify(info));
        doPopup("info", "已导入到槽位 " + slot, "📥", 2, "#00ff00");
    } catch (e) {
        console.error("导入失败", e);
        alert("无效的存档代码！请确保你复制了完整的存档文本。");
    }
}

function deleteSlot(slot) {
    if (!confirm("确定要删除槽位 " + slot + " 的存档吗？此操作不可恢复！")) return;
    localStorage.removeItem(getSaveSlotKey(slot));
    doPopup("info", "已删除槽位 " + slot, "🗑", 2, "#ff6666");
}

function clearAllSlots() {
    for (let i = 1; i <= SAVE_SLOT_COUNT; i++) {
        localStorage.removeItem(getSaveSlotKey(i));
    }
}
function utf8_to_b64(str) {
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function(match, p1) {
        return String.fromCharCode('0x' + p1);
    }));
}

function b64_to_utf8(str) {
    try {
        const cleaned = str.replace(/\s/g, '');
        const binary = atob(cleaned);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return new TextDecoder('utf-8').decode(bytes);
    } catch (e) {
        throw new Error('无效的存档代码：不是有效的 Base64 字符串');
    }
}

function save(force) {
	if (!player) return;
    NaNcheck(player);
    if (NaNalert && !force) return;
    let saveStr = JSON.stringify(player);
    let encoded = utf8_to_b64(saveStr);
    localStorage.setItem(getModID(), encoded);
    
    let optStr = JSON.stringify(window.options);
    let encodedOpt = utf8_to_b64(optStr);
    localStorage.setItem(getModID() + "_options", encodedOpt);
}
function startplayerBase() {
	return {
		tab: layoutInfo.startTab,
		navTab: (layoutInfo.showTree ? layoutInfo.startNavTab : "none"),
		time: Date.now(),
		notify: {},
		versionType: modInfo.id,
		version: VERSION.num,
		beta: VERSION.beta,
		timePlayed: 0,
		keepGoing: false,
		hasNaN: false,

		points: modInfo.initialStartPoints,
		subtabs: {},
		lastSafeTab: (readData(layoutInfo.showTree) ? "none" : layoutInfo.startTab)
	};
}
function getStartplayer() {
    let playerdata = startplayerBase();

    let extraDataFunc = null;
    if (typeof addedPlayerData === 'function') {
        extraDataFunc = addedPlayerData;
    } else if (typeof addePlayerData === 'function') {
        extraDataFunc = addePlayerData;
    }

    if (extraDataFunc) {
        let extradata = extraDataFunc();
        for (let thing in extradata)
            playerdata[thing] = extradata[thing];
    }

	playerdata.infoboxes = {};
	for (let layer in layers) {
		playerdata[layer] = getStartLayerData(layer);

		if (layers[layer].tabFormat && !Array.isArray(layers[layer].tabFormat)) {
			playerdata.subtabs[layer] = {};
			playerdata.subtabs[layer].mainTabs = Object.keys(layers[layer].tabFormat)[0];
		}
		if (layers[layer].microtabs) {
			if (playerdata.subtabs[layer] == undefined)
				playerdata.subtabs[layer] = {};
			for (let item in layers[layer].microtabs)
				playerdata.subtabs[layer][item] = Object.keys(layers[layer].microtabs[item])[0];
		}
		if (layers[layer].infoboxes) {
			if (playerdata.infoboxes[layer] == undefined)
				playerdata.infoboxes[layer] = {};
			for (let item in layers[layer].infoboxes)
				playerdata.infoboxes[layer][item] = false;
		}
	}
	return playerdata;
}
function getStartLayerData(layer) {
	layerdata = {};
	if (layers[layer].startData)
		layerdata = layers[layer].startData();

	if (layerdata.unlocked === undefined)
		layerdata.unlocked = true;
	if (layerdata.total === undefined)
		layerdata.total = decimalZero;
	if (layerdata.best === undefined)
		layerdata.best = decimalZero;
	if (layerdata.resetTime === undefined)
		layerdata.resetTime = 0;
	if (layerdata.forceTooltip === undefined)
		layerdata.forceTooltip = false;

	layerdata.buyables = getStartBuyables(layer);
	if (layerdata.noRespecConfirm === undefined) layerdata.noRespecConfirm = false
	if (layerdata.clickables == undefined)
		layerdata.clickables = getStartClickables(layer);
	layerdata.spentOnBuyables = decimalZero;
	layerdata.upgrades = [];
	layerdata.milestones = [];
	layerdata.lastMilestone = null;
	layerdata.achievements = [];
	layerdata.challenges = getStartChallenges(layer);
	layerdata.grid = getStartGrid(layer);
	layerdata.prevTab = ""

	return layerdata;
}
function getStartBuyables(layer) {
	let data = {};
	if (layers[layer].buyables) {
		for (id in layers[layer].buyables)
			if (isPlainObject(layers[layer].buyables[id]))
				data[id] = decimalZero;
	}
	return data;
}
function getStartClickables(layer) {
	let data = {};
	if (layers[layer].clickables) {
		for (id in layers[layer].clickables)
			if (isPlainObject(layers[layer].clickables[id]))
				data[id] = "";
	}
	return data;
}
function getStartChallenges(layer) {
	let data = {};
	if (layers[layer].challenges) {
		for (id in layers[layer].challenges)
			if (isPlainObject(layers[layer].challenges[id]))
				data[id] = 0;
	}
	return data;
}
function getStartGrid(layer) {
	let data = {};
	if (! layers[layer].grid) return data
	if (layers[layer].grid.maxRows === undefined) layers[layer].grid.maxRows=layers[layer].grid.rows
	if (layers[layer].grid.maxCols === undefined) layers[layer].grid.maxCols=layers[layer].grid.cols

	for (let y = 1; y <= layers[layer].grid.maxRows; y++) {
		for (let x = 1; x <= layers[layer].grid.maxCols; x++) {
			data[100*y + x] = layers[layer].grid.getStartData(100*y + x)
		}
	}
	return data;
}

function mergeObjects(target, source) {
    for (let key in source) {
        if (source[key] instanceof Decimal) {
            if (!(target[key] instanceof Decimal)) {
                target[key] = new Decimal(source[key]);
            }
        } else if (Array.isArray(source[key])) {
            if (!Array.isArray(target[key])) {
                target[key] = source[key].slice();
            }
        } else if (source[key] && typeof source[key] === 'object') {
            if (!target[key] || typeof target[key] !== 'object') {
                target[key] = {};
            }
            mergeObjects(target[key], source[key]);
        } else {
            if (!(key in target) || target[key] === undefined) {
                target[key] = source[key];
            }
        }
    }
}

function fixSave() {
    // ===== 新增辅助函数：基于默认模板递归转换 Decimal =====
    function convertDecimalFromDefault(obj, defaultObj) {
        if (!obj || typeof obj !== 'object' || !defaultObj || typeof defaultObj !== 'object') return;
        for (let key in defaultObj) {
            let defaultValue = defaultObj[key];
            if (defaultValue instanceof Decimal) {
                if (obj[key] !== undefined && !(obj[key] instanceof Decimal)) {
                    try {
                        obj[key] = new Decimal(obj[key]);
                    } catch (e) {
                        obj[key] = new Decimal(0);
                    }
                }
            } else if (defaultValue && typeof defaultValue === 'object') {
                if (obj[key] && typeof obj[key] === 'object') {
                    convertDecimalFromDefault(obj[key], defaultValue);
                }
            }
        }
    }

    // 1️⃣ 转换根对象中的 Decimal 字段
    const defaultPlayer = getStartplayer();
    convertDecimalFromDefault(player, defaultPlayer);

    // 2️⃣ 转换每个 Layer 中的 Decimal 字段
    for (let layer in layers) {
        if (player[layer]) {
            const defaultData = getStartLayerData(layer);
            convertDecimalFromDefault(player[layer], defaultData);
        }
    }

    // ===== 保留原有的 restoreDecimals，用于处理序列化为 {sign, layer, mag} 的 Decimal =====
    function restoreDecimals(obj) {
        if (!obj || typeof obj !== 'object') return;
        for (let key in obj) {
            let val = obj[key];
            if (val && typeof val === 'object' && val.sign !== undefined && val.layer !== undefined && val.mag !== undefined) {
                obj[key] = new Decimal(val);
            } else if (Array.isArray(val)) {
                for (let i = 0; i < val.length; i++) {
                    restoreDecimals(val[i]);
                }
            } else if (val && typeof val === 'object') {
                restoreDecimals(val);
            }
        }
    }
    restoreDecimals(player);
    for (let layer in layers) {
        if (player[layer]) restoreDecimals(player[layer]);
    }

    // ===== 以下为原有的合并逻辑，保持不变 =====
    const defaultPlayer2 = getStartplayer();  // 重新获取以防被修改
    for (let key in defaultPlayer2) {
        if (!(key in player) || player[key] === undefined) {
            player[key] = defaultPlayer2[key];
        } else if (defaultPlayer2[key] instanceof Decimal) {
            if (!(player[key] instanceof Decimal)) {
                player[key] = new Decimal(player[key] || 0);
            }
        } else if (typeof defaultPlayer2[key] === 'object' && defaultPlayer2[key] !== null) {
            if (typeof player[key] !== 'object' || player[key] === null) {
                player[key] = {};
            }
            for (let subKey in defaultPlayer2[key]) {
                if (!(subKey in player[key]) || player[key][subKey] === undefined) {
                    player[key][subKey] = defaultPlayer2[key][subKey];
                }
            }
        }
    }

    for (let layer in layers) {
        if (!player[layer]) {
            player[layer] = getStartLayerData(layer);
        } else {
            const defaultData = getStartLayerData(layer);
            mergeObjects(player[layer], defaultData);
        }

        if (player[layer].buyables && layers[layer].buyables) {
            for (let id in layers[layer].buyables) {
                if (isPlainObject(layers[layer].buyables[id])) {
                    if (!(id in player[layer].buyables)) {
                        player[layer].buyables[id] = decimalZero;
                    } else if (!(player[layer].buyables[id] instanceof Decimal)) {
                        player[layer].buyables[id] = new Decimal(player[layer].buyables[id] || 0);
                    }
                }
            }
        }

        if (player[layer].challenges && layers[layer].challenges) {
            for (let id in layers[layer].challenges) {
                if (isPlainObject(layers[layer].challenges[id])) {
                    if (!(id in player[layer].challenges)) {
                        player[layer].challenges[id] = 0;
                    }
                }
            }
        }
    }

    if (!(player.points instanceof Decimal)) {
        player.points = new Decimal(player.points || 0);
    }

    for (let layer in layers) {
        if (!player[layer]) continue;
        if (typeof layers[layer].startData === 'function') {
            const defaults = layers[layer].startData();
            for (let key in defaults) {
                if (defaults[key] instanceof Decimal) {
                    if (!(player[layer][key] instanceof Decimal)) {
                        player[layer][key] = new Decimal(player[layer][key] ?? 0);
                    }
                }
            }
        }
    }
}

function fixData(defaultData, newData) {
    if (!newData) return;
    for (let item in defaultData) {
        if (defaultData[item] == null) {
            if (newData[item] === undefined) newData[item] = null;
        }
        else if (Array.isArray(defaultData[item])) {
            if (newData[item] === undefined) newData[item] = defaultData[item];
            else fixData(defaultData[item], newData[item]);
        }
        else if (defaultData[item] instanceof Decimal) {
            if (newData[item] === undefined) newData[item] = defaultData[item];
            else newData[item] = new Decimal(newData[item]);
        }
        else if (defaultData[item] && typeof defaultData[item] === "object") {
            if (newData[item] === undefined || typeof newData[item] !== "object") newData[item] = defaultData[item];
            else fixData(defaultData[item], newData[item]);
        }
        else {
            if (newData[item] === undefined) newData[item] = defaultData[item];
        }
    }
}
function load() {

	for (let layer in layers) {
        if (player[layer] && !(player[layer].points instanceof Decimal)) {
            player[layer].points = new Decimal(player[layer].points || 0);
        }
    }
	
	if (typeof window.options === 'undefined') {
        window.options = getStartOptions();
    }
    let get;
    try {
        get = localStorage.getItem(getModID());
    } catch(e) {
        console.error("本地数据读取失败", e);
        get = null;
    }

    if (get === null || get === undefined) {
        player = getStartplayer();
        options = getStartOptions();
    } else {
        try {
            let decoded = b64_to_utf8(get);
            player = JSON.parse(decoded);
        } catch(e) {
            console.error("加载存档失败，重置存档", e);
            player = getStartplayer();
        }
        if (!player) player = getStartplayer();
        fixSave();
        loadOptions();
		options = window.options; 
    }

    if (!player) player = getStartplayer();
    if (!options) options = getStartOptions();

	if (player.offlineProd) {
		if (player.offTime === undefined)
			player.offTime = { remain: 0 };
		player.offTime.remain += (Date.now() - player.time) / 1000;
	}
	player.time = Date.now();
	versionCheck();
	changeTheme();
	changeTreeQuality();
	updateLayers();
	setupModInfo();

	setupTemp();
	updateTemp();
	updateTemp();
	updateTabFormats()
	loadVue();
	resizeCanvas();
	applyZoomSetting();
	applyTextSelectSetting();
    applyFont();
}

function loadOptions() {
    if (typeof window.options === 'undefined') {
        window.options = getStartOptions();
    }
    let get2 = localStorage.getItem(getModID() + "_options");
    if (get2) {
        try {
            let decoded = b64_to_utf8(get2);
            let savedOpts = JSON.parse(decoded);
            for (let key in savedOpts) {
                window.options[key] = savedOpts[key];
            }
        } catch(e) {
            console.error("加载选项失败，使用默认配置", e);
        }
    }
    if (themes.indexOf(window.options.theme) < 0) window.options.theme = "default";
}

function setupModInfo() {
	modInfo.changelog = changelog;
	modInfo.winText = winText ? winText : `恭喜！ 你达到了终局并完成了这款游戏， 但是现在......`;

}
function fixNaNs() {
	NaNcheck(player);
}
function NaNcheck(data) {
	for (item in data) {
		if (data[item] == null) {
		}
		else if (Array.isArray(data[item])) {
			NaNcheck(data[item]);
		}
		else if (data[item] !== data[item] || checkDecimalNaN(data[item])) {
            data[item] = new Decimal(0);
			if (!NaNalert) {
				NaNalert = true;
				alert("发现 NaN 值, 名为 '" + item + "'。 请让模组制作者知道！你可以刷新界面，然后你的值会被定义。")
				return
			}
		}
		else if (data[item] instanceof Decimal && data[item].eq(NaN)) {
            data[item] = new Decimal(0);
            if (!NaNalert) {
                NaNalert = true;
                alert("发现 NaN 值, 名为 '" + item + "'。请让模组制作者知道！你可以刷新界面，然后你的值会被定义。");
                return;
            }
        }
		else if ((!!data[item]) && (data[item].constructor === Object)) {
			NaNcheck(data[item]);
		}
	}
}
function exportSave() {
    let saveStr = JSON.stringify(player);
    let str = utf8_to_b64(saveStr);
    const el = document.createElement("textarea");
    el.value = str;
    document.body.appendChild(el);
    el.select();
    el.setSelectionRange(0, 99999);
    document.execCommand("copy");
    document.body.removeChild(el);
    doPopup("info", "当前游戏已导出到剪贴板", "📋", 2, "#00aaff");
}
function importSave(imported = undefined, forced = false) {
    if (imported === undefined) {
        imported = prompt("在这里粘贴你的存档");
    }
    if (imported === null || imported === undefined) {
        return;
    }
    imported = String(imported);
    if (imported.trim() === "") {
        alert("你没有输入任何内容！");
        return;
    }
    try {
        const cleaned = imported.replace(/\s/g, '');
        const decoded = b64_to_utf8(cleaned);
        const tempPlr = Object.assign(getStartplayer(), JSON.parse(decoded));
        if (tempPlr.versionType != modInfo.id && !forced && !confirm("这个存档似乎来自其他模组！确定要导入吗？")) {
            return;
        }
        window.player = tempPlr;
        player = window.player;
        player.versionType = modInfo.id;
        fixSave();
        versionCheck();
        NaNcheck(player); 
        save();
        window.location.reload();
    } catch (e) {
        console.error("导入失败", e);
        alert("无效的存档代码！请确保你复制了完整的存档文本，且没有多余的空格或换行。");
        return;
    }
}
function versionCheck() {
	let setVersion = true;

	if (player.versionType === undefined || player.version === undefined) {
		player.versionType = modInfo.id;
		player.version = 0;
	}

	if (setVersion) {
		if (player.versionType == modInfo.id && VERSION.num > player.version) {
			player.keepGoing = false;
			if (fixOldSave)
				fixOldSave(player.version);
		}
		player.versionType = getStartplayer().versionType;
		player.version = VERSION.num;
		player.beta = VERSION.beta;
	}
}

var saveInterval = null;

function startSaveInterval() {
    if (saveInterval) clearInterval(saveInterval);
    saveInterval = setInterval(function () {
        if (!player || !tmp) return;
        if (player === undefined) return;
        if (tmp.gameEnded && !player.keepGoing) return;
        if (window.options.autosave) save();
    }, 5000);
}

window.onbeforeunload = () => {
    if (window.options.autosave) {
        save();
    }
};