// Copyright 2026 Takuto Nakamura
//
//    Licensed under the Apache License, Version 2.0 (the "License");
//    you may not use this file except in compliance with the License.
//    You may obtain a copy of the License at
//
//        http://www.apache.org/licenses/LICENSE-2.0
//
//    Unless required by applicable law or agreed to in writing, software
//    distributed under the License is distributed on an "AS IS" BASIS,
//    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//    See the License for the specific language governing permissions and
//    limitations under the License.

using System.Runtime.InteropServices;

namespace RunCat365
{
    internal sealed class SystemThemeWatcher : NativeWindow, IDisposable
    {
        private const int WM_SETTINGCHANGE = 0x001A;
        private Theme _lastSystemTheme;
        private readonly Func<Theme> GetSystemTheme;

        internal event Action<Theme>? SystemThemeChanged;

        internal SystemThemeWatcher(Func<Theme> getSystemTheme)
        {
            GetSystemTheme = getSystemTheme;
            _lastSystemTheme = GetSystemTheme();
            CreateHandle(new CreateParams());
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == WM_SETTINGCHANGE && m.LParam != IntPtr.Zero)
            {
                var setting = Marshal.PtrToStringUni(m.LParam);
                if (setting == "ImmersiveColorSet")
                {
                    var currentTheme = GetSystemTheme();
                    if (currentTheme != _lastSystemTheme)
                    {
                        _lastSystemTheme = currentTheme;
                        SystemThemeChanged?.Invoke(currentTheme);
                    }
                }
            }

            base.WndProc(ref m);
        }

        public void Dispose()
        {
            DestroyHandle();
        }
    }
}
