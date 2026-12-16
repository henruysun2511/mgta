import type { Setting } from "@/types/domain";
import type { SettingInput } from "@/types/inputs";
import http from "@/lib/http";

const settingService = {
  getSetting: () => http.get<Setting>("admin/setting"),
  updateSetting: (data: SettingInput) =>
    http.patch<Setting>("admin/setting", data),
};

export default settingService;
